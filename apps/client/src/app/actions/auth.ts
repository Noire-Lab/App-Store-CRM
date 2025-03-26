import { redirect } from 'next/navigation';
import { api, apiRoutes, loginRoute } from '@/lib';

export async function logout() {
  await api.delete(apiRoutes.logout);
  redirect(loginRoute);
}
