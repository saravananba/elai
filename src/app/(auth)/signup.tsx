import { useState } from 'react';

import { Button, Field, Notice, Screen, T } from '@/components/ui';
import { validateSignUp, type SignUpErrors, type SignUpInput } from '@/lib/auth';
import { useApp } from '@/state/app';

export default function SignUp() {
  const { signUp } = useApp();
  const [form, setForm] = useState<SignUpInput>({ name: '', phone: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [failed, setFailed] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const bind = (key: keyof SignUpInput) => ({
    value: form[key], error: errors[key],
    onChangeText: (t: string) => { setForm((f) => ({ ...f, [key]: t })); setErrors((e) => ({ ...e, [key]: undefined })); },
  });

  const submit = async () => {
    const found = validateSignUp(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const problem = await signUp(form).catch(() => 'We couldn’t create your account. Try again.');
    if (problem) { setFailed(problem); setBusy(false); }
  };

  return (
    <Screen>
      {failed ? <Notice bad text={failed} /> : null}
      <Field label="Name" autoComplete="name" textContentType="name" {...bind('name')} />
      <Field label="Mobile number" keyboardType="phone-pad" autoComplete="tel" placeholder="10-digit number" {...bind('phone')} />
      <Field label="Email" keyboardType="email-address" autoCapitalize="none" autoComplete="email" {...bind('email')} />
      <Field label="Delivery address" multiline placeholder="Door number, street, area, city, PIN code" {...bind('address')} />
      <Field label="Password" secureTextEntry autoCapitalize="none" autoComplete="new-password" placeholder="At least 8 characters" {...bind('password')} />
      <Button label="Create account" onPress={submit} busy={busy} />
      <T v="small">Your account is saved only on this phone.</T>
    </Screen>
  );
}
