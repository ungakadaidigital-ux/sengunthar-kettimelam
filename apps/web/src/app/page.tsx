import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px', alignItems: 'center' }}>
      
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '80px 20px', background: 'url("https://www.transparenttextures.com/patterns/stardust.png") #FAF7F5', borderRadius: '24px', width: '100%', boxShadow: 'inset 0 0 100px rgba(123, 30, 58, 0.05)' }}>
        <h1 style={{ fontSize: '48px', color: '#7B1E3A', marginBottom: '16px', fontWeight: '800', lineHeight: '1.2' }}>
          Find Your Soulmate Within<br/>The Sengunthar Community
        </h1>
        <p style={{ fontSize: '18px', color: '#6B5B52', maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
          A secure, verified, and premium matrimony platform designed exclusively for our community. 100% Privacy guaranteed.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link href="/register" style={{ background: '#7B1E3A', color: 'white', padding: '14px 32px', borderRadius: '30px', textDecoration: 'none', fontSize: '16px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(123,30,58,0.3)' }}>
            Register Free
          </Link>
          <Link href="/login" style={{ background: 'white', color: '#7B1E3A', border: '2px solid #7B1E3A', padding: '14px 32px', borderRadius: '30px', textDecoration: 'none', fontSize: '16px', fontWeight: 'bold' }}>
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', width: '100%' }}>
        <div style={{ padding: '32px', background: 'white', borderRadius: '16px', textAlign: 'center', border: '1px solid #E5DDD7', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <h3 style={{ color: '#7B1E3A', fontSize: '20px', marginBottom: '12px' }}>Verified Profiles</h3>
          <p style={{ color: '#6B5B52', fontSize: '14px', lineHeight: '1.5' }}>Every profile goes through an Aadhaar/PAN verification process to eliminate fake accounts.</p>
        </div>
        <div style={{ padding: '32px', background: 'white', borderRadius: '16px', textAlign: 'center', border: '1px solid #E5DDD7', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <h3 style={{ color: '#7B1E3A', fontSize: '20px', marginBottom: '12px' }}>Photo Privacy</h3>
          <p style={{ color: '#6B5B52', fontSize: '14px', lineHeight: '1.5' }}>You decide who sees your photos. Choose Public, Protected (only matches), or Private.</p>
        </div>
        <div style={{ padding: '32px', background: 'white', borderRadius: '16px', textAlign: 'center', border: '1px solid #E5DDD7', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <h3 style={{ color: '#7B1E3A', fontSize: '20px', marginBottom: '12px' }}>Horoscope Matching</h3>
          <p style={{ color: '#6B5B52', fontSize: '14px', lineHeight: '1.5' }}>Built-in 10 Porutham matching system to ensure spiritual compatibility.</p>
        </div>
      </section>
    </div>
  );
}
