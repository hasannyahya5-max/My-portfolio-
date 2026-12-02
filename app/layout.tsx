import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yehya Hasan — Software Engineering Student',
  description: 'Third-year Software Engineering student from Ethiopia, developing technical skills through study and practice.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
