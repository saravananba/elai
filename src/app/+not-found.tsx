import { Redirect } from 'expo-router';

import { useApp } from '@/state/app';

/** Unknown links go to the first screen this person is allowed to open. */
export default function NotFound() {
  const { user } = useApp();
  return <Redirect href={user ? '/' : '/welcome'} />;
}
