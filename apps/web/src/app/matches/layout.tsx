import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'வரன் தேடல் | செங்குந்தர் கெட்டிமேளம்',
  description:
    'மாவட்டம், படிப்பு, தொழில் மற்றும் வயதின் அடிப்படையில் செங்குந்தர் சமூகத்திற்கான பொருத்தமான வரன்களைத் தேடுங்கள்.',
};

export default function MatchesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
