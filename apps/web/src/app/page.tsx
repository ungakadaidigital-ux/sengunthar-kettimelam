'use client';

import { useState, useRef } from 'react'; // useRef சேர்க்கப்பட்டுள்ளது
import Link from 'next/link';
import Image from 'next/image';

const DISTRICTS = [
  "அரியலூர்", "சென்னை", "கோயம்புத்தூர்", "கடலூர்", "தர்மபுரி", "திண்டுக்கல்", "ஈரோடு", 
  "கன்னியாகுமரி", "கரூர்", "கிருஷ்ணகிரி", "மதுரை", "நாகப்பட்டினம்", "நாமக்கல்", "நீலகிரி", 
  "பெரம்பலூர்", "புதுக்கோட்டை", "ராமநாதபுரம்", "சேலம்", "சிவகங்கை", "தஞ்சாவூர்", 
  "தேனி", "தூத்துக்குடி", "திருச்சி", "திருவள்ளூர்", "திருவாரூர்", "திருப்பூர்", 
  "திருநெல்வேலி", "திருப்பத்தூர்", "வேலூர்", "விழுப்புரம்", "விருதுநகர்", "செங்கல்பட்டு", "ராணிப்பேட்டை", "மயிலாடுதுறை", "கள்ளக்குறிச்சி", "தென்காசி"
];

const STARS = [
  "அஸ்வினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிடம்", "திருவாதிரை", "புனர்பூசம்", 
  "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "அஸ்தம்", "சித்திரை", "சுவாதி", 
  "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்", "திருவோணம்", 
  "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி"
];

const AGE_GROUPS = [
  "21 - 25", "26 - 30", "31 - 35", "36 - 40", "41 - 45", "46 - 50", "50+"
];

export default function HomePage() {
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const resultsRef = useRef<HTMLDivElement>(null); // ஸ்க்ரோல் செய்ய ரெஃப்

  const featuredProfiles = [
    { id: 'SK48291', name: 'Priya', age: 24, height: "5'3\"", edu: 'BE (Computer Science)', job: 'Software Engineer', location: 'சென்னை' },
    { id: 'SK48314', name: 'Karthik', age: 28, height: "5'8\"", edu: 'ME (Mechanical)', job: 'Project Manager', location: 'ஈரோடு' },
    { id: 'SK48356', name: 'Divya', age: 25, height: "5'2\"", edu: 'MBA (Finance)', job: 'Bank Officer', location: 'கோயம்புத்தூர்' },
    { id: 'SK48402', name: 'Surya', age: 29, height: "5'9\"", edu: 'B.Tech (IT)', job: 'Senior Consultant', location: 'திருநெல்வேலி' },
  ];

  const handleSearch = () => {
    setHasSearched(true);
    setResults([]);
    // தேடிய 1 வினாடி கழித்து, தானாகவே முடிவுப் பகுதிக்கு ஸ்க்ரோல் ஆகும்
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  return (
    <div style={{ background: '#FAF7F5' }}>
      
      <section className="hero-section" style={{ padding: '40px 16px' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          
          <div className="hero-content" style={{ flex: '1 1 500px' }}>
            <span style={{ background: '#C9A227', color: '#7B1E3A', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', display: 'inline-block', marginBottom: '16px' }}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளம்
            </span>
            
            <h1 style={{ fontSize: '42px', color: '#7B1E3A', margin: '0 0 10px 0', fontWeight: 'bold', lineHeight: '1.2' }}>
              செங்குந்தர் கெட்டிமேளம்
            </h1>
            <p style={{ fontSize: '18px', color: '#6B5B52', marginBottom: '32px', fontWeight: '500' }}>
              அன்புடை நெஞ்சம் கலந்திடும் தளம்
            </p>

            <div className="search-form" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block', fontSize: '14px' }}>மணமகன் / மணமகள்</label>
                <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
                  <option value="">அனைத்து</option>
                  <option>மணமகன்</option>
                  <option>மணமகள்</option>
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block', fontSize: '14px' }}>வயது (Age)</label>
                <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
                  <option value="">அனைத்து வயது</option>
                  {AGE_GROUPS.map(age => <option key={age} value={age}>{age}</option>)}
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block', fontSize: '14px' }}>நட்சத்திரம் (Star)</label>
                <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
                  <option value="">அனைத்து நட்சத்திரங்கள்</option>
                  {STARS.map(star => <option key={star} value={star}>{star}</option>)}
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block', fontSize: '14px' }}>மாவட்டம் (District)</label>
                <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
                  <option value="">அனைத்து மாவட்டங்கள்</option>
                  {DISTRICTS.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
              
              <button 
                onClick={handleSearch}
                className="sg-btn sg-btn--primary" 
                style={{ gridColumn: '1 / -1', marginTop: '8px', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                🔍 வரன் தேடு
              </button>
            </div>
          </div>

          <div className="hero-image-container" style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
             <img 
               src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop" 
               alt="Sengunthar Wedding Couple" 
               style={{ borderRadius: '24px', objectFit: 'cover', width: '100%', maxWidth: '500px', height: 'auto', boxShadow: '0 20px 40px rgba(123, 30, 58, 0.15)' }}
             />
          </div>

        </div>
      </section>

      {/* Search Results / Empty State (ref சேர்க்கப்பட்டுள்ளது) */}
      {hasSearched && (
        <section ref={resultsRef} style={{ padding: '40px 16px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', color: '#7B1E3A', marginBottom: '20px' }}>தேடல் முடிவுகள்</h2>
          {results.length === 0 ? (
            <div style={{ padding: '40px', background: '#FFF', borderRadius: '12px', border: '1px solid #E5D9D3', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '20px', color: '#7B1E3A', marginBottom: '10px' }}>மன்னிக்கவும்!</h3>
              <p style={{ fontSize: '16px', color: '#6B5B52' }}>தங்கள் தேடலுக்குரிய வரன்கள் யாரும் இல்லை.</p>
            </div>
          ) : (
            <div>வரன்கள் காட்டப்படும்...</div>
          )}
        </section>
      )}

      {/* Featured Profiles */}
      <section style={{ padding: '60px 16px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', color: '#7B1E3A', textAlign: 'center', marginBottom: '40px' }}>
          சிறப்பு வரன்கள்
          <div style={{ width: '100px', height: '2px', background: '#C9A227', margin: '12px auto 0 auto' }}></div>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {featuredProfiles.map(profile => (
            <div key={profile.id} className="sg-card" style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <div style={{ height: '220px', background: '#F0EBE8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9B8AE' }}>
                [ புகைப்படம் ]
              </div>
              <div className="sg-card-body" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '18px', color: '#7B1E3A', margin: '0 0 12px 0' }}>{profile.id}</h3>
                <div style={{ fontSize: '14px', color: '#6B5B52', lineHeight: '1.8' }}>
                  <p style={{ margin: 0 }}>வயது: {profile.age}, உயரம்: {profile.height}</p>
                  <p style={{ margin: 0 }}>படிப்பு: {profile.edu}</p>
                  <p style={{ margin: 0 }}>வேலை: {profile.job}</p>
                  <p style={{ margin: 0 }}>மாவட்டம்: {profile.location}</p>
                </div>
                <button style={{ width: '100%', marginTop: '20px', padding: '10px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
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
