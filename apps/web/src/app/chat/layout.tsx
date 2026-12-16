import type { ReactNode } from 'react';
import { RequireAuth } from '@/components/RequireAuth';

export default function ChatLayout({ children }: { children: ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}
