import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'உள்நுழையுங்கள் | செங்குந்தர் கெட்டிமேளம்',
  description:
    'உங்கள் கைபேசி எண்ணை உள்ளிட்டு, OTP மூலம் செங்குந்தர் கெட்டிமேளம் தளத்தில் பாதுகாப்பாக உள்நுழையுங்கள்.',
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
