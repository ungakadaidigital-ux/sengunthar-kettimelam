import '@kettimelam/ui/styles.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ display: 'flex', minHeight: '100vh', background: '#F0EBE8' }}>
        <aside style={{ width: '250px', background: '#7B1E3A', color: 'white', padding: '24px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '32px' }}>Kettimelam Admin</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</a>
            <a href="/verifications" style={{ color: 'white', textDecoration: 'none' }}>Verifications</a>
            <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>Reports</a>
          </nav>
        </aside>
        <main style={{ flex: 1, padding: '32px' }}>{children}</main>
      </body>
    </html>
  );
}
