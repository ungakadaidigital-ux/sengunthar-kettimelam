import Link from 'next/link';

export default function HomePage() {
  // இவை தற்காலிக மாதிரி தரவுகள் (Mock Data). பின்னர் API-ஐ இணைக்கலாம்.
  const featuredProfiles = [
    { id: 'SK48291', name: 'Priya', age: 24, height: "5'3\"", edu: 'BE (Computer Science)', job: 'Software Engineer', location: 'சென்னை (Chennai)' },
    { id: 'SK48314', name: 'Karthik', age: 28, height: "5'8\"", edu: 'ME (Mechanical)', job: 'Project Manager', location: 'ஈரோடு (Erode)' },
    { id: 'SK48356', name: 'Divya', age: 25, height: "5'2\"", edu: 'MBA (Finance)', job: 'Bank Officer', location: 'கோயம்புத்தூர் (Coimbatore)' },
    { id: 'SK48402', name: 'Surya', age: 29, height: "5'9\"", edu: 'B.Tech (IT)', job: 'Senior Consultant', location: 'திருநெல்வேலி (Tirunelveli)' },
  ];

  return (
    <div style={{ background: '#FAF7F5', minHeight: '100vh' }}>
      
      {/* Hero Section */}
      <section style={{ padding: '60px 24px', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px' }}>
          
          {/* Left Content */}
          <div style={{ flex: '1 1 500px' }}>
            <span style={{ background: '#C9A227', color: '#7B1E3A', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளம்
            </span>
            <h1 style={{ fontSize: '46px', color: '#7B1E3A', margin: '16px 0 12px 0', fontWeight: 'bold' }}>
              அன்புடை நெஞ்சம் கலந்திடும் தளம்!
            </h1>
            <p style={{ fontSize: '18px', color: '#6B5B52', marginBottom: '32px' }}>
              செங்குந்தர் சமூகத்திற்கான நம்பகமான திருமணத் தளம்
            </p>

            {/* Search Form */}
            <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 10px 30px rgba(123, 30, 58, 0.08)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#6B5B52', display: 'block', marginBottom: '6px' }}>மணமகன் / மணமகள்</label>
                <select style={{ width: '100%', padding: '10px', border: '1px solid #E5DDD7', borderRadius: '6px', outline: 'none' }}>
                  <option>மணமகன்</option>
                  <option>மணமகள்</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#6B5B52', display: 'block', marginBottom: '6px' }}>வயது (Age)</label>
                <select style={{ width: '100%', padding: '10px', border: '1px solid #E5DDD7', borderRadius: '6px', outline: 'none' }}>
                  <option>21 - 32</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#6B5B52', display: 'block', marginBottom: '6px' }}>நட்சத்திரம் (Star)</label>
                <select style={{ width: '100%', padding: '10px', border: '1px solid #E5DDD7', borderRadius: '6px', outline: 'none' }}>
                  <option>அனைத்து நட்சத்திரங்கள்</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#6B5B52', display: 'block', marginBottom: '6px' }}>மாவட்டம் (District)</label>
                <select style={{ width: '100%', padding: '10px', border: '1px solid #E5DDD7', borderRadius: '6px', outline: 'none' }}>
                  <option>சென்னை, ஈரோடு, கோவை...</option>
                </select>
              </div>
              <button style={{ gridColumn: 'span 2', background: '#7B1E3A', color: 'white', padding: '14px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '16px', marginTop: '8px', cursor: 'pointer' }}>
                🔍 வரன் தேடு / Search
              </button>
            </div>
          </div>

          {/* Right Illustration Placeholder */}
          <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '450px', height: '400px', background: '#F0EBE8', borderRadius: '16px', border: '1px solid #E5DDD7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE', textAlign: 'center', padding: '20px' }}>
              [ இங்கே மணமகன்-மணமகள் <br/> Illustration படத்தை இணைக்கவும் ]
            </div>
          </div>
        </div>
      </section>

      {/* Featured Profiles Section */}
      <section style={{ padding: '60px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', color: '#7B1E3A', textAlign: 'center', marginBottom: '40px' }}>
          சிறப்பு வரன்கள் (Featured Profiles)
          <div style={{ width: '100px', height: '2px', background: '#C9A227', margin: '12px auto 0 auto' }}></div>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {featuredProfiles.map(profile => (
            <div key={profile.id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #E5DDD7', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
              {/* Photo Placeholder */}
              <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
                [ Profile Photo ]
              </div>
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '18px', color: '#7B1E3A', margin: '0 0 12px 0' }}>{profile.id}</h3>
                <div style={{ fontSize: '14px', color: '#6B5B52', lineHeight: '1.8' }}>
                  <p style={{ margin: 0 }}>வயது: {profile.age}, உயரம்: {profile.height}</p>
                  <p style={{ margin: 0 }}>படிப்பு: {profile.edu}</p>
                  <p style={{ margin: 0 }}>வேலை: {profile.job}</p>
                  <p style={{ margin: 0 }}>மாவட்டம்: {profile.location}</p>
                </div>
                
                <button style={{ width: '100%', background: '#7B1E3A', color: 'white', padding: '12px', border: 'none', borderRadius: '6px', fontWeight: 'bold', marginTop: '20px', cursor: 'pointer' }}>
                  விவரம் காண்க / View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
