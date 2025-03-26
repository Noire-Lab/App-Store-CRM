'use server';
import { maxAgeThemeCookie, XUserColorScheme } from '@/constants';
import { ThemeValues } from '@/types';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function changeTheme() {
  const currentTheme =
    (await cookies()).get(XUserColorScheme)?.value ?? ThemeValues.DARK;

  const newTheme =
    currentTheme === ThemeValues.DARK ? ThemeValues.LIGHT : ThemeValues.DARK;

  // Set the cookie using Set-Cookie header
  (await cookies()).set(XUserColorScheme, newTheme, {
    maxAge: maxAgeThemeCookie,
    path: '/', // Important for cookie visibility
  });

  // Optional redirect if needed to reflect the theme change
  // redirect('/');
}
