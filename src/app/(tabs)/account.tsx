import { useState } from 'react';
import { View } from 'react-native';

import { Button, Field, Notice, Screen, T } from '@/components/ui';
import { useApp } from '@/state/app';

export default function Account() {
  const { user, setAddress, logOut } = useApp();
  const [address, setText] = useState(user?.address ?? '');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string>();
  if (!user) return null;

  const save = () => {
    if (address.trim().length < 10) return setError('Enter your full delivery address');
    setAddress(address);
    setSaved(true);
  };
  return (
    <Screen top>
      <View>
        <T v="title">{user.name}</T>
        <T>+91 {user.phone.slice(0, 5)} {user.phone.slice(5)}</T>
        <T>{user.email}</T>
      </View>
      <Field label="Delivery address" multiline value={address} error={error}
        onChangeText={(t) => { setText(t); setSaved(false); setError(undefined); }} />
      {saved ? <Notice text="Address saved. New orders will come here." /> : null}
      <Button label="Save address" onPress={save} />
      <Button kind="quiet" icon="log-out-outline" label="Log out" onPress={logOut} />
    </Screen>
  );
}
