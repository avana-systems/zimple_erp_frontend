import { Redirect } from 'expo-router';
import { ROUTES } from '@/lib/constants';

export default function Home() {
  return <Redirect href={ROUTES.createAccount} />;
}
