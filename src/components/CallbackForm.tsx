import { useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useDict } from '../i18n/useDict';
import { useTranslation } from 'react-i18next';
import { API_URL } from '../links';
import { labelSx } from '../theme';

/**
 * A plan card asking the form to open with that plan attached.
 *
 * <p>A custom event rather than lifted state or a context, because the two components are far apart
 * in the tree — a plan card is inside a Section inside a grid — and the only thing that needs to
 * travel is one string, once, in response to a click. Threading a setter through three components
 * that have no other reason to know about it would be the larger change.
 */
export const ASK_FOR_CALLBACK = 'easymaz:callback';

export function askForCallback(plan?: string) {
  window.dispatchEvent(new CustomEvent(ASK_FOR_CALLBACK, { detail: { plan } }));
}

/** What the browser can tell before bothering the server. Mirrors the API's own rule. */
const LOOKS_LIKE_A_PHONE = /^(?:\+?251|0)(?:9|7)\d{8}$/;

type State = 'idle' | 'sending' | 'done' | 'failed';

/**
 * "Ask us to call you."
 *
 * <p>It replaced three mailto buttons that asked an owner to compose an email in order to buy
 * something. Two fields, because two is what is needed to phone somebody back; everything else is a
 * better question on the call than on a form.
 */
export function CallbackForm() {
  const d = useDict();
  const { i18n } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState<string | undefined>(undefined);
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<State>('idle');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onAsk = (event: Event) => {
      const asked = (event as CustomEvent<{ plan?: string }>).detail?.plan;
      setPlan(asked);
      // Focus follows the intent. Somebody who pressed "Request a callback" on a plan card has
      // already decided; landing them on the form with the cursor in the first field is the whole
      // difference between one press and three.
      nameRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener(ASK_FOR_CALLBACK, onAsk);
    return () => window.removeEventListener(ASK_FOR_CALLBACK, onAsk);
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();

    const found: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) {
      found.name = d.callback.errName;
    }
    if (!LOOKS_LIKE_A_PHONE.test(phone.replace(/[\s-]/g, ''))) {
      found.phone = d.callback.errPhone;
    }
    setErrors(found);
    if (found.name || found.phone) {
      return;
    }

    setState('sending');
    try {
      const response = await fetch(`${API_URL}/p/callback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          phoneNumber: phone.replace(/[\s-]/g, ''),
          plan,
          language: i18n.language,
          website: honeypot,
        }),
      });
      // The API answers 202 when it took it and 429 when it did not. Both are "handled"; only a
      // network failure or a 5xx leaves the visitor with nothing, and that is what the fallback is
      // for.
      if (!response.ok && response.status !== 429) {
        throw new Error(String(response.status));
      }
      setState('done');
    } catch {
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <Alert severity="success" variant="outlined" sx={{ color: 'var(--fg)', borderColor: 'var(--fg-faint)' }}>
        {d.callback.done.replace('{{phone}}', phone.trim())}
      </Alert>
    );
  }

  return (
    <Stack component="form" onSubmit={submit} spacing={2.5} sx={{ maxWidth: 460 }}>
      <Typography sx={{ color: 'var(--fg-dim)' }}>{d.callback.body}</Typography>

      {plan && (
        <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
          {d.callback.plan}: {plan}
        </Typography>
      )}

      <TextField
        inputRef={nameRef}
        label={d.callback.name}
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={!!errors.name}
        helperText={errors.name}
        required
        autoComplete="name"
        slotProps={{ htmlInput: { maxLength: 60 } }}
      />

      <TextField
        label={d.callback.phone}
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        error={!!errors.phone}
        helperText={errors.phone}
        required
        type="tel"
        autoComplete="tel"
        placeholder="0912 345 678"
        slotProps={{ htmlInput: { maxLength: 20, inputMode: 'tel' } }}
      />

      {/* The honeypot. Off-screen rather than display:none, which some form fillers skip, and
          aria-hidden with tabIndex -1 so nobody using a keyboard or a screen reader ever meets it. */}
      <Box
        component="input"
        type="text"
        name="website"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        sx={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />

      <Box>
        <Button type="submit" variant="contained" disabled={state === 'sending'}>
          {state === 'sending' ? d.callback.sending : d.callback.submit}
        </Button>
      </Box>

      {state === 'failed' && (
        <Alert severity="warning" variant="outlined" sx={{ color: 'var(--fg)' }}>
          {d.callback.failed}{' '}
          <Box component="a" href={`mailto:${d.contact.email}`} sx={{ color: 'var(--fg)' }}>
            {d.contact.email}
          </Box>
        </Alert>
      )}
    </Stack>
  );
}
