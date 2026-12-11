import type { Metadata } from 'next';
import {
  Inter,
  Spline_Sans_Mono,
  Big_Shoulders,
  Mona_Sans,
  Martian_Mono,
} from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--f',
  weight: 'variable',
  axes: ['opsz'],
});

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--fm',
  weight: 'variable',
});

const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  variable: '--ah-display',
  weight: 'variable',
  axes: ['opsz'],
  adjustFontFallback: false,
});

const monaSans = Mona_Sans({
  subsets: ['latin'],
  variable: '--ah-text',
  weight: 'variable',
  axes: ['wdth'],
});

const martianMono = Martian_Mono({
  subsets: ['latin'],
  variable: '--ah-mono',
  weight: 'variable',
  axes: ['wdth'],
});

export const metadata: Metadata = {
  title: 'Samar Anand — AI & Full Stack Engineer',
  description:
    'Portfolio of Samar Anand — B.Tech Computer Science (AI & ML) at VIT Bhopal University (CGPA: 8.69 / 10.00). Creator of FounderReach, MedQueue AI, VibeCode, and CartPilot AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${splineMono.variable} ${bigShoulders.variable} ${monaSans.variable} ${martianMono.variable}`}
    >
      <body className="antialiased bg-[#f4f2ee] text-[#0e0e0e] selection:bg-[#ff4d1f]/20 selection:text-[#0e0e0e]">
        {children}
      </body>
    </html>
  );
}
