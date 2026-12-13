'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// முழு மாவட்டங்கள் மற்றும் நட்சத்திரங்கள் லிஸ்ட்
const TAMIL_NADU_DISTRICTS = [
  "அரியலூர்", "சென்னை", "கோயம்புத்தூர்", "கடலூர்", "தர்மபுரி", "திண்டுக்கல்", "ஈரோடு", 
  "கன்னியாகுமரி", "கரூர்", "கிருஷ்ணகிரி", "மதுரை", "நாகப்பட்டினம்", "நாமக்கல்", "நீலகிரி", 
  "பெரம்பலூர்", "புதுக்கோட்டை", "ராமநாதபுரம்", "சேலம்", "சிவகங்கை", "தஞ்சாவூர்", 
  "தேனி", "தூத்துக்குடி", "திருச்சி", "திருவள்ளூர்", "திருவாரூர்", "திருப்பூர்", 
  "திருநெல்வேலி", "திருப்பத்தூர்", "வேலூர்", "விழுப்புரம்", "விருதுநகர்", "செங்கல்பட்டு", "ராணிப்பேட்டை", "மயிலாடுதுறை"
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

  const featuredProfiles = [
    { id: 'SK48291', name: 'Priya', age: 24, height: "5'3\"", edu: 'BE (Computer Science)', job: 'Software Engineer', location: 'சென்னை' },
    { id: 'SK48314', name: 'Karthik', age: 28, height: "5'8\"", edu: 'ME (Mechanical)', job: 'Project Manager', location: 'ஈரோடு' },
    { id: 'SK48356', name: 'Divya', age: 25, height: "5'2\"", edu: 'MBA (Finance)', job: 'Bank Officer', location: 'கோயம்புத்தூர்' },
    { id: 'SK48402', name: 'Surya', age: 29, height: "5'9\"", edu: 'B.Tech (IT)', job: 'Senior Consultant', location: 'திருநெல்வேலி' },
  ];

  const handleSearch = () => {
    setHasSearched(true);
    setResults([]); // API-ல் இருந்து டேட்டா வராதபட்சத்தில் காலியாக இருக்கும்
  };

  return (
    <div style={{ background: '#FAF7F5' }}>
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
          
          <div className="hero-content">
            <span style={{ background: '#C9A227', color: '#7B1E3A', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', display: 'inline-block', marginBottom: '16px' }}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளம்
            </span>
            
            {/* முகப்பு பெயர் மாற்றப்பட்டுள்ளது */}
            <h1 style={{ fontSize: '42px', color: '#7B1E3A', margin: '0 0 10px 0', fontWeight: 'bold', lineHeight: '1.2' }}>
              செங்குந்தர் கெட்டிமேளம்
            </h1>
            <h2 style={{ fontSize: '20px', color: '#6B5B52', marginBottom: '32px', fontWeight: 'normal' }}>
              அன்புடை நெஞ்சம் கலந்திடும் தளம்
            </h2>

            {/* Search Form */}
            <div className="search-form" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>மணமகன் / மணமகள்</label>
                <select style={{ width: '100%' }}>
                  <option>அனைத்து</option>
                  <option>மணமகன்</option>
                  <option>மணமகள்</option>
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>வயது (Age)</label>
                <select style={{ width: '100%' }}>
                  <option value="">அனைத்து வயது</option>
                  {AGE_GROUPS.map(age => <option key={age} value={age}>{age}</option>)}
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>நட்சத்திரம் (Star)</label>
                <select style={{ width: '100%' }}>
                  <option value="">அனைத்து நட்சத்திரங்கள்</option>
                  {STARS.map(star => <option key={star} value={star}>{star}</option>)}
                </select>
              </div>
              <div>
                <label className="sg-label" style={{ marginBottom: '6px', display: 'block' }}>மாவட்டம் (District)</label>
                <select style={{ width: '100%' }}>
                  <option value="">அனைத்து மாவட்டங்கள்</option>
                  {TAMIL_NADU_DISTRICTS.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
              
              <button 
                onClick={handleSearch}
                className="sg-btn sg-btn--primary" 
                style={{ gridColumn: 'span 2', marginTop: '8px' }}
              >
                🔍 வரன் தேடு / Search
              </button>
            </div>
          </div>

          {/* Hero Image (இயற்கையான திருமண புகைப்படம்) */}
          <div className="hero-image-container">
             <Image 
               src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop" 
               alt="Sengunthar Wedding Couple" 
               width={500} 
               height={500} 
               style={{ borderRadius: '24px', objectFit: 'cover', width: '100%', height: 'auto', boxShadow: '0 20px 40px rgba(123, 30, 58, 0.15)' }}
               priority
             />
          </div>
        </div>
      </section>

      {/* Search Results / Empty State */}
      {hasSearched && (
        <section style={{ padding: '40px 16px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', color: '#7B1E3A' }}>தேடல் முடிவுகள் (Search Results)</h2>
          {results.length === 0 ? (
            <div style={{ padding: '40px', background: '#FFF', borderRadius: '12px', border: '1px solid #E5D9D3' }}>
              <p style={{ fontSize: '18px', color: '#6B5B52' }}>மன்னிக்கவும், தங்கள் தேடலுக்குரிய வரன்கள் யாரும் இல்லை.</p>
              <p style={{ fontSize: '14px', color: '#9C8C83' }}>(No profiles found matching your criteria)</p>
            </div>
          ) : (
            <div>வரன்கள் காட்டப்படும்...</div>
          )}
        </section>
      )}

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
