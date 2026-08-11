import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fairwaytrip — Your golf trip, all in one place',
  description: 'Build and book complete golf trips across Alabama and the Southeast: tee times, stays, flights and transportation.',
};

export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
