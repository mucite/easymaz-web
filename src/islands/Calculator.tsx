import { useEffect, useState } from 'react';
import type { Resources } from '../i18n/en';
import type { Lang } from '../i18n/lang';
import {
  DEFAULT_QUOTE,
  MAX_PREMISES,
  TERMS,
  breakdown,
  money,
  quote,
  type Amount,
  type Plan,
  type Term,
} from '../pricing';
import { askForCallback } from './callbackChannel';

export type CalculatorProps = { lang: Lang; copy: Resources['pricing']['calculator'] };

/**
 * The price calculator. Plain React and plain CSS (islands.css), so the browser downloads React
 * and nothing else for it. Every figure comes from src/pricing.ts.
 *
 * Day one = licences + mini PCs + the first support term, for every premises.
 * Monthly = the support rate for the plan x premises.
 * First year = licences + mini PCs + 12 months of support (the same for any term: no discount).
 */
export default function Calculator({ lang, copy }: CalculatorProps) {
  const id = 'calc';
  const [premises, setPremises] = useState(DEFAULT_QUOTE.premises);
  const [term, setTerm] = useState<Term>(DEFAULT_QUOTE.term);
  const [miniPc, setMiniPc] = useState(DEFAULT_QUOTE.miniPc);

  // The plan is not a choice: it follows the number of premises.
  const q = quote({ premises, term, miniPc });
  // Highlight the matching plan in the price list above.
  useEffect(() => {
    document.documentElement.dataset.calcPlan = q.plan;
  }, [q.plan]);
  const planName = q.plan === 'enterprise' ? copy.enterprise : copy.professional;
  const clamp = (n: number) => Math.min(MAX_PREMISES, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1));

  const results: { key: string; label: string; note: string; amount: Amount; lead?: boolean }[] = [
    { key: 'day', label: copy.dayOne, note: copy.dayOneNote, amount: q.dayOne, lead: true },
    { key: 'month', label: copy.monthly, note: copy.monthlyNote, amount: q.monthly },
    { key: 'year', label: copy.firstYear, note: copy.firstYearNote, amount: q.firstYear },
  ];

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="calc-field">
          <label className="calc-label" htmlFor={`${id}-n`}>
            {copy.premises}
          </label>
          <div className="stepper">
            <button
              type="button"
              aria-label={copy.fewer}
              aria-controls={`${id}-n`}
              disabled={premises <= 1}
              onClick={() => setPremises((n) => clamp(n - 1))}
            >
              <span aria-hidden="true">−</span>
            </button>
            <input
              id={`${id}-n`}
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_PREMISES}
              value={premises}
              onChange={(e) => setPremises(clamp(Number(e.target.value)))}
              aria-describedby={`${id}-n-hint`}
            />
            <button
              type="button"
              aria-label={copy.more}
              aria-controls={`${id}-n`}
              disabled={premises >= MAX_PREMISES}
              onClick={() => setPremises((n) => clamp(n + 1))}
            >
              <span aria-hidden="true">+</span>
            </button>
          </div>
          <p className="calc-hint" id={`${id}-n-hint`}>
            {copy.premisesHint}
          </p>
        </div>

        <fieldset className="calc-field">
          <legend className="calc-label">{copy.plan}</legend>
          <div className="seg">
            {(['professional', 'enterprise'] as Plan[]).map((p) => (
              <label key={p} className={q.plan === p ? undefined : 'off'}>
                <input
                  type="radio"
                  name={`${id}-plan`}
                  value={p}
                  checked={q.plan === p}
                  disabled={q.plan !== p}
                  readOnly
                  aria-describedby={`${id}-plan-${p}`}
                />
                <span>
                  {p === 'enterprise' ? copy.enterprise : copy.professional}
                  <small id={`${id}-plan-${p}`}>{p === 'enterprise' ? copy.enterpriseNeeds : copy.professionalOnly}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="calc-field">
          <legend className="calc-label">{copy.term}</legend>
          <div className="seg">
            {TERMS.map((t) => (
              <label key={t}>
                <input type="radio" name={`${id}-term`} value={t} checked={term === t} onChange={() => setTerm(t)} />
                <span>
                  {t} {copy.months}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="calc-field">
          <legend className="calc-label">{copy.miniPc}</legend>
          <div className="seg">
            {[true, false].map((v) => (
              <label key={String(v)}>
                <input
                  type="radio"
                  name={`${id}-pc`}
                  value={v ? 'yes' : 'no'}
                  checked={miniPc === v}
                  onChange={() => setMiniPc(v)}
                />
                <span>{v ? copy.yes : copy.no}</span>
              </label>
            ))}
          </div>
          {!miniPc && <p className="calc-hint">{copy.miniPcHint}</p>}
        </fieldset>
      </div>

      <div className="calc-out">
        <dl aria-live="polite">
          {results.map((r) => (
            <div key={r.key} className={r.lead ? 'calc-row lead' : 'calc-row'}>
              <dt>
                {r.label}
                <span className="calc-note">{r.note}</span>
              </dt>
              <dd>
                <span className="calc-total">{money(r.amount.gross, lang)}</span>
                <span className="calc-net">{breakdown(r.amount, lang)}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="calc-install">{copy.install}</p>
        <button
          type="button"
          className="btn-primary"
          onClick={() =>
            askForCallback(
              `${premises} × ${planName}, ${term} ${copy.months}${miniPc ? `, ${copy.miniPc}` : ''}: ${money(q.dayOne.gross, lang)}`,
            )
          }
        >
          {copy.cta}
        </button>
      </div>
    </div>
  );
}
