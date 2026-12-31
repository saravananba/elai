import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Field, Notice, Screen } from '@/components/ui';
import { useApp } from '@/state/app';

export default function LogIn() {
  const { logIn } = useApp();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [failed, setFailed] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!login.trim() || !password) return setFailed('Enter your mobile number or email, and your password.');
    setBusy(true);
    const problem = await logIn(login, password).catch(() => 'We couldn’t log you in. Try again.');
    if (problem) { setFailed(problem); setBusy(false); }
  };

  return (
    <Screen>
      {failed ? <Notice bad text={failed} /> : null}
      <Field label="Mobile number or email" autoCapitalize="none" autoComplete="username" value={login} onChangeText={setLogin} />
      <Field label="Password" secureTextEntry autoCapitalize="none" autoComplete="current-password" value={password} onChangeText={setPassword} onSubmitEditing={submit} />
      <Button label="Log in" onPress={submit} busy={busy} />
      <Button kind="quiet" label="Create an account" onPress={() => router.replace('/signup')} />
    </Screen>
  );
}
