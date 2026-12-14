'use client';

export default function AssistedServicePage() {
  // ⚠️ உங்கள் வாட்ஸ்அப் எண்ணை இங்கே மாற்றவும் (நாட்டுக் குறியீட்டுடன், உ.ம்: 919876543210)
  const WHATSAPP_NUMBER = '919876543210'; 
  const WHATSAPP_MESSAGE = 'வணக்கம், எனக்கு செங்குந்தர் கெட்டிமேளம் திருமண உதவியாளர் சேவை பற்றி மேலும் தெரிந்துகொள்ள வேண்டும்.';

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div style={{ background: '#FAF7F5', minHeight: '80vh', padding: '40px 16px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        
        {/* ஹீரோ பகுதி */}
        <h1 style={{ fontSize: '36px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '16px' }}>
          தனிப்பட்ட திருமண உதவியாளர் சேவை
        </h1>
        <p style={{ fontSize: '18px', color: '#6B5B52', marginBottom: '40px', lineHeight: '1.6' }}>
          உங்களுக்காக நேரடியாக வரன்களைத் தேடி, ஜாதகம் பொருத்திப் பார்த்து, குடும்பத்தினருடன் பேசி முடிவெடுக்க எங்கள் நிபுணர்கள் உதவுகிறோம்.
        </p>

        {/* அம்சங்கள் (Features) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center', marginBottom: '48px' }}>
          
          <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', flex: '1 1 250px', maxWidth: '300px' }}>
            <span style={{ fontSize: '40px', display: 'block', marginBottom: '16px' }}>🤝</span>
            <h3 style={{ fontSize: '18px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '8px' }}>தனிப்பயனாக்கப்பட்ட தேடல்</h3>
            <p style={{ fontSize: '14px', color: '#6B5B52', margin: 0 }}>உங்கள் விருப்பங்களுக்கு ஏற்ப நாங்களே சிறந்த வரன்களைத் தேர்ந்தெடுப்போம்.</p>
          </div>

          <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', flex: '1 1 250px', maxWidth: '300px' }}>
            <span style={{ fontSize: '40px', display: 'block', marginBottom: '16px' }}>📞</span>
            <h3 style={{ fontSize: '18px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '8px' }}>குடும்பத்துடன் ஒருங்கிணைப்பு</h3>
            <p style={{ fontSize: '14px', color: '#6B5B52', margin: 0 }}>வரன்களின் குடும்பத்தினருடன் நேரடியாகப் பேசி விவரங்களைச் சேகரிப்போம்.</p>
          </div>

          <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', flex: '1 1 250px', maxWidth: '300px' }}>
            <span style={{ fontSize: '40px', display: 'block', marginBottom: '16px' }}>🔒</span>
            <h3 style={{ fontSize: '18px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '8px' }}>முழு ரகசியத்தன்மை</h3>
            <p style={{ fontSize: '14px', color: '#6B5B52', margin: 0 }}>உங்கள் தகவல்கள் மற்றும் பேச்சுவார்த்தைகள் முழுமையாகப் பாதுகாக்கப்படும்.</p>
          </div>

        </div>

        {/* வாட்ஸ்அப் பட்டன் */}
        <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', border: '2px solid #C9A227', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '24px', color: '#7B1E3A', marginBottom: '16px' }}>
            இந்தச் சேவையைப் பெற விரும்புகிறீர்களா?
          </h2>
          <p style={{ fontSize: '16px', color: '#6B5B52', marginBottom: '32px' }}>
            எங்கள் நிபுணர்களுடன் நேரடியாகப் பேச, கீழே உள்ள பட்டனைக் கிளிக் செய்யவும்.
          </p>
          
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: '#25D366', color: 'white', padding: '16px 32px', 
              borderRadius: '50px', fontSize: '18px', fontWeight: 'bold', 
              textDecoration: 'none', boxShadow: '0 4px 12px rgba(37, 211, 102, 0.4)',
              transition: 'transform 0.2s'
            }}
          >
            <span>💬</span> வாட்ஸ்அப்பில் தொடர்பு கொள்ள
          </a>
        </div>

      </div>
    </div>
  );
}
