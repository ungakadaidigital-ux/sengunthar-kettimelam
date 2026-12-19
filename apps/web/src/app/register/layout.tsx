import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'பதிவு செய்யுங்கள் | செங்குந்தர் கெட்டிமேளம்',
  description:
    'செங்குந்தர் சமூகத்திற்கான தமிழ் திருமணத் தளத்தில் இலவசமாகப் பதிவு செய்யுங்கள். பெண் பயனர்களுக்கு அனைத்தும் இலவசம்.',
};

export default function RegisterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
