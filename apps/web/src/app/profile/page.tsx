'use client';

import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">My Profile</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Link href="/profile/edit" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Edit Profile Details</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Update your basic info, education, and occupation.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>

        <Link href="/profile/preferences" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Partner Preferences</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Set your preferred age, height, education, and location.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>

        <Link href="/profile/verification" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>ID Verification</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Get a verified badge to build trust.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>

        <Link href="/photos" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Manage Photos</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Upload and manage your profile photos.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>

        <Link href="/saved" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Saved Profiles</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Profiles you have bookmarked for later.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>

        <Link href="/recent" style={{ textDecoration: 'none' }}>
          <div className="sg-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>Recently Viewed</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Profiles you have viewed recently.</p>
            </div>
            <span style={{ fontSize: '24px' }}>→</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
