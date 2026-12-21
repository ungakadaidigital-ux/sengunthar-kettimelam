'use client';

import { useAuth } from '@/lib/use-auth';
import { NotificationBell } from '@/components/NotificationBell';
import styles from './nav.module.css';

export function PhoneRightActions() {
  const { isReady, isAuthenticated } = useAuth();
  if (!isReady || !isAuthenticated) return null;

  return (
    <div className={styles.phoneRightActions}>
      <NotificationBell />
    </div>
  );
}
