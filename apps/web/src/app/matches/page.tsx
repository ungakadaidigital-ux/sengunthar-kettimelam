'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';
import {
  TAMIL_DISTRICTS,
  EDUCATION_OPTIONS,
  OCCUPATION_OPTIONS,
} from '@/lib/form-suggestions';
import {
  VerifiedBadge,
  isProfileVerified,
} from '@/components/VerifiedBadge';

export default function MatchesPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [search, setSearch] = useState({
    location: '',
    education: '',
    occupation: '',
    ageMin: '',
    ageMax: '',
    kootam: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch() {
    setError('');
    setHasSearched(true);
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.location) params.append('location', search.location);
      if (search.education) params.append('education', search.education);
      if (search.occupation) params.append('occupation', search.occupation);
      if (search.ageMin) params.append('ageMin', search.ageMin);
      if (search.ageMax) params.append('ageMax', search.ageMax);
      if (search.kootam) params.append('kootam', search.kootam);

      const res = await api.get<any>(`/profiles/search?${params.toString()}`);
      setProfiles(res.items ?? []);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'தேடலை முடிக்க முடியவில்லை');
      setProfiles([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1
        className="page-title"
        style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px' }}
      >
        வரன் தேடல்
      </h1>

      <div
        className="sg-card"
        style={{
          padding: '24px',
          marginBottom: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        }}
      >
        <div className="sg-form-group">
          <label
            className="sg-label"
            htmlFor="search-location"
            style={{
              fontWeight: 'bold',
              marginBottom: '8px',
              display: 'block',
            }}
          >
            மாவட்டம் / நகரம்
          </label>
          <input
            id="search-location"
            className="sg-input"
            list="location-options"
            placeholder="உ.ம். சென்னை"
            value={search.location}
            onChange={(e) =>
              setSearch({ ...search, location: e.target.value })
            }
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />
        </div>

        <div className="sg-form-group">
          <label
            className="sg-label"
            htmlFor="search-education"
            style={{
              fontWeight: 'bold',
              marginBottom: '8px',
              display: 'block',
            }}
          >
            படிப்பு
          </label>
          <input
            id="search-education"
            className="sg-input"
            list="education-options"
            placeholder="உ.ம். B.E, MBA"
            value={search.education}
            onChange={(e) =>
              setSearch({ ...search, education: e.target.value })
            }
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />
        </div>

        <div className="sg-form-group">
          <label
            className="sg-label"
            htmlFor="search-occupation"
            style={{
              fontWeight: 'bold',
              marginBottom: '8px',
              display: 'block',
            }}
          >
            தொழில்
          </label>
          <input
            id="search-occupation"
            className="sg-input"
            list="occupation-options"
            placeholder="உ.ம். பொறியாளர்"
            value={search.occupation}
            onChange={(e) =>
              setSearch({ ...search, occupation: e.target.value })
            }
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />
        </div>

        <div className="sg-form-group">
          <label
            className="sg-label"
            htmlFor="search-kootam"
            style={{
              fontWeight: 'bold',
              marginBottom: '8px',
              display: 'block',
            }}
          >
            கூத்தம் (குலம்)
          </label>
          <input
            id="search-kootam"
            className="sg-input"
            placeholder="உ.ம். காரியம்"
            value={search.kootam}
            onChange={(e) => setSearch({ ...search, kootam: e.target.value })}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />
        </div>

        <div className="sg-form-group">
          <label
            className="sg-label"
            style={{
              fontWeight: 'bold',
              marginBottom: '8px',
              display: 'block',
            }}
          >
            வயது வரம்பு
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="sg-input"
              type="number"
              aria-label="குறைந்த வயது"
              placeholder="குறைவு"
              value={search.ageMin}
              onChange={(e) =>
                setSearch({ ...search, ageMin: e.target.value })
              }
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid #ccc',
              }}
            />
            <input
              className="sg-input"
              type="number"
              aria-label="அதிக வயது"
              placeholder="அதிகம்"
              value={search.ageMax}
              onChange={(e) =>
                setSearch({ ...search, ageMax: e.target.value })
              }
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid #ccc',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            className="sg-btn sg-btn--secondary"
            style={{
              width: '100%',
              height: '46px',
              background: '#7B1E3A',
              color: '#fff',
              borderRadius: '6px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={handleSearch}
            disabled={isLoading}
          >
            {isLoading ? 'தேடுகிறது...' : 'தேடுங்கள்'}
          </button>
        </div>
      </div>

      <datalist id="location-options">
        {TAMIL_DISTRICTS.map((d) => (
          <option key={d} value={d} />
        ))}
      </datalist>
      <datalist id="education-options">
        {EDUCATION_OPTIONS.map((e) => (
          <option key={e} value={e} />
        ))}
      </datalist>
      <datalist id="occupation-options">
        {OCCUPATION_OPTIONS.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {!hasSearched && !isLoading && (
          <p
            style={{
              color: '#6B5B52',
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '40px',
            }}
          >
            வரன்களைத் தேட மேலே உள்ள விவரங்களை நிரப்பி &apos;தேடுங்கள்&apos;
            பொத்தானை அழுத்துங்கள்.
          </p>
        )}

        {error && (
          <div
            role="alert"
            style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '20px',
              background: '#FDE8E7',
              color: '#8F1E18',
              border: '1px solid #F3C4C0',
              borderRadius: '8px',
            }}
          >
            {error}
          </div>
        )}

        {hasSearched && !isLoading && !error && profiles.length === 0 && (
          <p
            style={{
              color: '#6B5B52',
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '40px',
            }}
          >
            தேடலுக்கான முடிவுகள் இல்லை. மேலே உள்ள விவரங்களை மாற்றி மீண்டும்
            தேடுங்கள்.
          </p>
        )}

        {profiles.map((p) => {
          const verified = isProfileVerified(p);
          const metaParts = [
            p.occupation,
            p.workLocation,
            p.kootam,
          ].filter(Boolean);

          return (
            <div
              key={p.id}
              className="sg-card"
              style={{
                background: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              }}
            >
              <div
                style={{
                  height: '220px',
                  background: '#F0EBE8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C9B8AE',
                }}
              >
                {p.photos?.[0] && p.photos[0].privacy === 'PUBLIC' ? (
                  <img
                    src={p.photos[0].url}
                    alt={p.fullName}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  '[ புகைப்படம் இல்லை ]'
                )}
              </div>
              <div className="sg-card-body" style={{ padding: '20px' }}>
                <h2
                  style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: '#7B1E3A',
                    margin: '0 0 8px 0',
                  }}
                >
                  {p.fullName}
                  {verified ? <VerifiedBadge /> : null}
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#6B5B52',
                    margin: '0 0 16px 0',
                  }}
                >
                  {metaParts.length > 0
                    ? metaParts.join(' | ')
                    : 'குறிப்பிடப்படவில்லை'}
                </p>
                <Link
                  href={`/matches/${p.id}`}
                  style={{
                    width: '100%',
                    display: 'block',
                    textAlign: 'center',
                    textDecoration: 'none',
                    background: '#7B1E3A',
                    color: '#fff',
                    padding: '10px',
                    borderRadius: '6px',
                    fontWeight: 'bold',
                  }}
                >
                  விவரம் காண்க
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
