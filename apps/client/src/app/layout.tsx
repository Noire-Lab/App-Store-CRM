import { ThemeType } from '@/types';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import { Toaster } from 'react-hot-toast';
import { XUserColorScheme } from '../constants';
import './globals.css';
import Providers from './providers';

const inter = Inter({
  variable: '--font-inter-sans',
  subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
  title: 'CRM',
  description: '',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const parsedCookies = await cookies();
  const colorScheme = parsedCookies.get(XUserColorScheme)?.value as
    | ThemeType
    | undefined;

  return (
    <html lang="ru" className={colorScheme} style={{ colorScheme }}>
      <body className={`${inter.variable} antialiased`}>
        <Providers>{children}</Providers>
        <Toaster
          position="bottom-right"
          containerStyle={{
            marginBottom: 32,
          }}
        />
      </body>
    </html>
  );
}
