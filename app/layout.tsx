import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: "Samar Anand | AI & Full Stack Engineer",
  description:
    "Portfolio of Samar Anand — B.Tech Computer Science (AI & ML) student at VIT Bhopal University (CGPA: 8.69 / 10.00). Architect of CartPilot AI multi-agent workforce, MedQueue AI clinical intake, and VibeCode browser IDE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${manrope.variable} antialiased bg-[#050507] text-[#fafafa]`}>
        {children}
      </body>
    </html>
  );
}
