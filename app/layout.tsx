import { Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';

const heading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' });
const body = Outfit({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Trendy Luxury | The Urban Elite Experience',
  description: 'The No. 1 drip store for the modern street aristocrat.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}