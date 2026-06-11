import type {Metadata} from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css'; // Global styles

const vazir = Vazirmatn({ subsets: ['arabic'], variable: '--font-vazirmatn' });

export const metadata: Metadata = {
  title: 'توسعه نما | نمای سه بعدی و پارامتریک',
  description: 'طراحی و اجرای نماهای سه بعدی، پارامتریک کامپوزیت و CNC در آذربایجان غربی و کردستان',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} scroll-smooth dark`}>
      <body className="font-sans bg-gray-50 text-gray-900 dark:bg-slate-dark dark:text-gray-100 antialiased transition-colors duration-300" suppressHydrationWarning>{children}</body>
    </html>
  );
}
