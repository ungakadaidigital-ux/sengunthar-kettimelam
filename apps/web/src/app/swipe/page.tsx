'use client';

import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { api } from '@/lib/api';

interface Profile {
  id: string;
  userId: string;
  fullName: string;
  age: number;
  occupation: string;
  workLocation: string;
  photos?: { url: string }[];
}

export default function SwipePage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // டம்மி டேட்டா (API வேலை செய்யாதபோது டெஸ்ட் செய்ய)
  useEffect(() => {
    async function fetchProfiles() {
      try {
        const res = await api.get<any>('/profiles/search?limit=10');
        if (res.items && res.items.length > 0) {
          setProfiles(res.items);
        } else {
          // டேட்டாபேஸில் யாரும் இல்லைனா இந்த டம்மி டேட்டா காட்டப்படும்
          setProfiles([
            { id: '1', userId: 'u1', fullName: 'பிரியா', age: 24, occupation: 'சாஃப்ட்வேர் இன்ஜினியர்', workLocation: 'சென்னை', photos: [{ url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500' }] },
            { id: '2', userId: 'u2', fullName: 'திவ்யா', age: 25, occupation: 'வங்கி அதிகாரி', workLocation: 'கோயம்புத்தூர்', photos: [{ url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500' }] },
            { id: '3', userId: 'u3', fullName: 'கார்த்திக்', age: 28, occupation: 'ப்ராஜெக்ட் மேனேஜர்', workLocation: 'ஈரோடு', photos: [{ url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500' }] },
          ]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProfiles();
  }, []);

  const currentProfile = profiles[currentIndex];

  const handleSwipe = async (direction: 'left' | 'right') => {
    if (!currentProfile) return;

    if (direction === 'right') {
      // வலப்புறம் இழுத்தால் விருப்பம் அனுப்பு
      try {
        await api.post('/interests', { receiverId: currentProfile.userId });
      } catch (err) {
        console.error('Interest failed', err);
      }
    }

    // அடுத்த வரனுக்குச் செல்
    setCurrentIndex((prev) => prev + 1);
  };

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#7B1E3A' }}>வரன்கள் தேடப்படுகிறது...</p>;

  if (!currentProfile) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px', padding: '20px' }}>
        <h2 style={{ color: '#7B1E3A', fontSize: '24px' }}>மேலும் வரன்கள் இல்லை!</h2>
        <p style={{ color: '#6B5B52' }}>தயவுசெய்து பின்னர் மீண்டும் வரவும்.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '20px', background: '#FAF7F5' }}>
      <h1 style={{ fontSize: '24px', color: '#7B1E3A', marginBottom: '30px' }}>வரன்களை ஸ்வைப் செய்யுங்கள்</h1>

      <div style={{ position: 'relative', width: '100%', maxWidth: '350px', height: '500px' }}>
        <SwipeCard key={currentProfile.id} profile={currentProfile} onSwipe={handleSwipe} />
      </div>
    </div>
  );
}

// தனி ஸ்வைப் கார்டு காம்போனென்ட்
function SwipeCard({ profile, onSwipe }: { profile: Profile, onSwipe: (dir: 'left' | 'right') => void }) {
  const controls = useAnimation();

  const handleDragEnd = async (event: any, info: any) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      // வலப்புறம்
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe('right');
    } else if (info.offset.x < -threshold) {
      // இடப்புறம்
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe('left');
    } else {
      // மையத்திற்குத் திரும்பு
      controls.start({ x: 0, rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      style={{
        width: '100%', height: '100%',
        background: '#fff', borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        overflow: 'hidden', position: 'absolute', cursor: 'grab'
      }}
    >
      {/* படம் */}
      <div style={{ height: '70%', width: '100%', background: '#F0EBE8' }}>
        {profile.photos?.[0] ? (
          <img src={profile.photos[0].url} alt={profile.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#C9B8AE', fontSize: '60px' }}>👤</div>
        )}
      </div>

      {/* விவரங்கள் */}
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 8px 0', color: '#7B1E3A', fontSize: '24px', fontWeight: 'bold' }}>
          {profile.fullName}, {profile.age}
        </h2>
        <p style={{ margin: 0, color: '#6B5B52', fontSize: '16px' }}>
          {profile.occupation}
        </p>
        <p style={{ margin: '4px 0 0 0', color: '#9C8C83', fontSize: '14px' }}>
          📍 {profile.workLocation}
        </p>
      </div>
    </motion.div>
  );
}
