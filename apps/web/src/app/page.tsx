import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: '48px', color: '#7B1E3A', marginBottom: '16px' }}>செங்குந்தர் கெட்டிமேளம்</h1>
      <p style={{ fontSize: '18px', color: '#6B5B52', marginBottom: '40px' }}>Find your perfect match within the Sengunthar community.</p>
      <Link href="/login" style={{ background: '#7B1E3A', color: 'white', padding: '12px 32px', borderRadius: '6px', textDecoration: 'none', fontSize: '18px' }}>
        Register / Login
      </Link>
    </div>
  );
}
