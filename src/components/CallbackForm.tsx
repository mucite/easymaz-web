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

/**
 * The fields, dressed from the section's own tokens rather than from MUI's palette.
 *
 * <p>Necessary because this form sits in a `tone="ink"` section, which is a dark ground *in both
 * themes* — the page dims where the story is about the lights going out. MUI, meanwhile, colours an
 * input from `palette.text.primary`, which in the light theme is near-black. The first version of
 * this form was therefore dark text and dark outlines on a dark panel: invisible in light mode and
 * fine in dark, which is exactly the bug that hides from whoever built it.
 *
 * <p>So every colour here comes from a `--fg` / `--rule` / `--surface` variable that the section
 * itself set. The form then follows its ground, whatever the theme is doing.
 */
const fieldSx = {
  '& .MuiInputLabel-root': { color: 'var(--fg-dim)' },
  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--fg)' },
  '& .MuiOutlinedInput-root': {
    color: 'var(--fg)',
    backgroundColor: 'var(--surface)',
    '& fieldset': { borderColor: 'var(--rule)' },
    '&:hover fieldset': { borderColor: 'var(--fg-faint)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--fg)' },
  },
  '& .MuiOutlinedInput-input::placeholder': { color: 'var(--fg-faint)', opacity: 1 },
  '& .MuiFormHelperText-root': { color: 'var(--fg-dim)' },
  // The error colour has to be legible on a dark ground too, so it is stated rather than inherited
  // from the palette's #d32f2f, which all but disappears against ink.
  '& .MuiInputLabel-root.Mui-error': { color: '#FF9A8A' },
  '& .MuiFormHelperText-root.Mui-error': { color: '#FF9A8A' },
  '& .MuiOutlinedInput-root.Mui-error fieldset': { borderColor: '#FF9A8A' },
} as const;

/** Same reasoning, for the two result banners. An Alert takes its ink from the severity palette. */
const alertSx = {
  color: 'var(--fg)',
  borderColor: 'var(--rule)',
  backgroundColor: 'var(--surface)',
  '& .MuiAlert-icon': { color: 'var(--fg-dim)' },
  '& a': { color: 'var(--fg)' },
} as const;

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
      // This API answers HTTP 200 and carries the real status inside the envelope, so
      // `response.ok` is true even for a refusal. Checked against production, where a name the
      // server would not accept came back as 200/{success:false,statusCode:400} — and an earlier
      // version of this function read that as a success and told the visitor we would call them.
      const envelope = (await response.json().catch(() => null)) as
        | { success?: boolean; statusCode?: number; message?: string }
        | null;

      const refused = envelope?.success === false;
      const status = envelope?.statusCode ?? response.status;

      if (refused && status === 400) {
        // Something they can fix. Both fields are flagged because the server does not say which.
        setErrors({ name: d.callback.errName, phone: d.callback.errPhone });
        setState('idle');
        return;
      }
      if (refused && status !== 429) {
        throw new Error(String(status));
      }
      // 202 taken, or 429 over a limit. Nothing to tell them apart about: in both cases their
      // number is either with us already or will be on the next try, and a rate limit is not
      // something to explain to somebody who just wants a phone call.
      setState('done');
    } catch {
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <Alert severity="success" variant="outlined" sx={alertSx}>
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
        sx={fieldSx}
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
        sx={fieldSx}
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
        {/* Outlined, not filled. Get Started owns the one blue button on the page; a second
            filled button beside it makes neither of them the primary action. */}
        <Button
          type="submit"
          variant="outlined"
          disabled={state === 'sending'}
          sx={{
            borderColor: 'var(--fg)',
            color: 'var(--fg)',
            '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' },
            '&.Mui-disabled': { borderColor: 'var(--rule)', color: 'var(--fg-faint)' },
          }}
        >
          {state === 'sending' ? d.callback.sending : d.callback.submit}
        </Button>
      </Box>

      {state === 'failed' && (
        <Alert severity="warning" variant="outlined" sx={alertSx}>
          {d.callback.failed}{' '}
          <Box component="a" href={`mailto:${d.contact.email}`} sx={{ color: 'var(--fg)' }}>
            {d.contact.email}
          </Box>
        </Alert>
      )}
    </Stack>
  );
}
