import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'ஜாதக பொருத்தம் | செங்குந்தர் கெட்டிமேளம்',
  description:
    'மணமகன் மற்றும் மணமகளின் ராசி, நட்சத்திரத்தைக் கொண்டு ஜாதக பொருத்தத்தை எளிதாகப் பாருங்கள்.',
};

export default function HoroscopeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
