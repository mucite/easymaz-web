import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import type { Resources } from '../i18n/en';
import type { Lang } from '../i18n/lang';
import { API_URL } from '../links';
import { ASK_FOR_CALLBACK, pendingCallback } from './callbackChannel';

const subscribe = (onChange: () => void) => {
  window.addEventListener(ASK_FOR_CALLBACK, onChange);
  return () => window.removeEventListener(ASK_FOR_CALLBACK, onChange);
};

/** 09/07 mobile numbers, with or without +251. */
const LOOKS_LIKE_A_PHONE = /^(?:\+?251|0)(?:9|7)\d{8}$/;

export type CallbackFormProps = { lang: Lang; copy: Resources['callback']; email: string };

type State = 'idle' | 'sending' | 'done' | 'failed';

/**
 * The callback form: a name and a number, which is all it takes to phone somebody back.
 * Plain React and the CSS in islands.css, hydrated only when it nears the viewport.
 */
export default function CallbackForm({ lang, copy, email }: CallbackFormProps) {
  const id = 'callback';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<State>('idle');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);

  // What another part of the page asked about (a package, a calculator quote). Undefined at build.
  const plan = useSyncExternalStore(subscribe, pendingCallback, () => undefined);
  useEffect(() => subscribe(() => nameRef.current?.focus({ preventScroll: true })), []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) found.name = copy.errName;
    if (!LOOKS_LIKE_A_PHONE.test(phone.replace(/[\s-]/g, ''))) found.phone = copy.errPhone;
    setErrors(found);
    if (found.name || found.phone) return;

    setState('sending');
    try {
      const response = await fetch(`${API_URL}/p/callback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          phoneNumber: phone.replace(/[\s-]/g, ''),
          plan,
          language: lang,
          website: honeypot,
        }),
      });
      const envelope = (await response.json().catch(() => null)) as { success?: boolean; statusCode?: number } | null;
      const refused = envelope?.success === false;
      const status = envelope?.statusCode ?? response.status;
      if (refused && status === 400) {
        setErrors({ name: copy.errName, phone: copy.errPhone });
        setState('idle');
        return;
      }
      // 429 means "already asked": the request is in, so it reads as done.
      if (refused && status !== 429) throw new Error(String(status));
      setState('done');
    } catch {
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <p className="form-note" role="status">
        {copy.done.replace('{{phone}}', phone.trim())}
      </p>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <p className="form-lede">{copy.body}</p>
      {plan && (
        <p className="form-about">
          {copy.plan}: {plan}
        </p>
      )}
      <div className="form-field">
        <label htmlFor={`${id}-name`}>{copy.name}</label>
        <input
          ref={nameRef}
          id={`${id}-name`}
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          maxLength={60}
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${id}-name-err` : undefined}
        />
        {errors.name && (
          <p className="form-error" id={`${id}-name-err`}>
            {errors.name}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor={`${id}-phone`}>{copy.phone}</label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder="0912 345 678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          maxLength={20}
          required
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
        />
        {errors.phone && (
          <p className="form-error" id={`${id}-phone-err`}>
            {errors.phone}
          </p>
        )}
      </div>
      {/* The honeypot: off-screen, out of the tab order, hidden from assistive technology. */}
      <input
        className="form-trap"
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
      />
      <button type="submit" className="btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? copy.sending : copy.submit}
      </button>
      {state === 'failed' && (
        <p className="form-error" role="alert">
          {copy.failed} <a href={`mailto:${email}`}>{email}</a>
        </p>
      )}
    </form>
  );
}
