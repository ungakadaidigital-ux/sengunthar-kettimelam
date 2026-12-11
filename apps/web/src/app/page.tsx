import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  const featuredProfiles = [
    { id: 'SK48291', name: 'Priya', age: 24, height: "5'3\"", edu: 'BE (Computer Science)', job: 'Software Engineer', location: 'சென்னை' },
    { id: 'SK48314', name: 'Karthik', age: 28, height: "5'8\"", edu: 'ME (Mechanical)', job: 'Project Manager', location: 'ஈரோடு' },
    { id: 'SK48356', name: 'Divya', age: 25, height: "5'2\"", edu: 'MBA (Finance)', job: 'Bank Officer', location: 'கோயம்புத்தூர்' },
    { id: 'SK48402', name: 'Surya', age: 29, height: "5'9\"", edu: 'B.Tech (IT)', job: 'Senior Consultant', location: 'திருநெல்வேலி' },
  ];

  return (
    <div style={{ background: '#FAF7F5' }}>
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
          
          <div className="hero-content">
            <span style={{ background: '#C9A227', color: '#7B1E3A', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', display: 'inline-block', marginBottom: '16px' }}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளம்
            </span>
            <h1 style={{ fontSize: '42px', color: '#7B1E3A', margin: '0 0 16px 0', fontWeight: 'bold', lineHeight: '1.2' }}>
              அன்புடை நெஞ்சம் கலந்திடும் தளம்
            </h1>
            <p style={{ fontSize: '16px', color: '#6B5B52', marginBottom: '32px' }}>
              செங்குந்தர் சமூகத்திற்கான நம்பகமான திருமணத் தளம்
            </p>

            {/* Search Form */}
            <div className="search-form">
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>மணமகன் / மணமகள்</label>
                <select>
                  <option>மணமகன்</option>
                  <option>மணமகள்</option>
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>வயது (Age)</label>
                <select>
                  <option>21 - 32</option>
                  <option>33 - 40</option>
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>நட்சத்திரம் (Star)</label>
                <select>
                  <option>அனைத்து நட்சத்திரங்கள்</option>
                  <option>அஸ்வினி</option>
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>மாவட்டம் (District)</label>
                <select>
                  <option>அனைத்து மாவட்டங்கள்</option>
                  <option>சென்னை</option>
                  <option>ஈரோடு</option>
                </select>
              </div>
              <button className="sg-btn sg-btn--primary" style={{ gridColumn: 'span 2', marginTop: '8px' }}>
                🔍 வரன் தேடு / Search
              </button>
            </div>
          </div>

          {/* Hero Image (Illustration) */}
          <div className="hero-image-container">
             <Image 
               src="https://images.unsplash.com/photo-1583939001392-25cbab5a1a1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Indian Wedding Couple" 
               width={500} 
               height={500} 
               style={{ borderRadius: '24px', objectFit: 'cover', width: '100%', height: 'auto', boxShadow: '0 20px 40px rgba(123, 30, 58, 0.15)' }}
               priority
             />
          </div>

        </div>
      </section>

      {/* Featured Profiles */}
      <section style={{ padding: '60px 16px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', color: '#7B1E3A', textAlign: 'center', marginBottom: '40px' }}>
          சிறப்பு வரன்கள் (Featured Profiles)
          <div style={{ width: '100px', height: '2px', background: '#C9A227', margin: '12px auto 0 auto' }}></div>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {featuredProfiles.map(profile => (
            <div key={profile.id} className="sg-card">
              <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
                [ Profile Photo ]
              </div>
              <div className="sg-card-body">
                <h3 style={{ fontSize: '18px', color: '#7B1E3A', margin: '0 0 12px 0' }}>{profile.id}</h3>
                <div style={{ fontSize: '14px', color: '#6B5B52', lineHeight: '1.8' }}>
                  <p style={{ margin: 0 }}>வயது: {profile.age}, உயரம்: {profile.height}</p>
                  <p style={{ margin: 0 }}>படிப்பு: {profile.edu}</p>
                  <p style={{ margin: 0 }}>வேலை: {profile.job}</p>
                  <p style={{ margin: 0 }}>மாவட்டம்: {profile.location}</p>
                </div>
                <button className="sg-btn sg-btn--primary" style={{ width: '100%', marginTop: '20px' }}>
                  விவரம் காண்க
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
