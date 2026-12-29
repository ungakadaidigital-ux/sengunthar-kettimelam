'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { Button, Card, CardBody } from '@kettimelam/ui';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/use-auth';
import { TAMIL_DISTRICTS } from '@/lib/form-suggestions';
import {
  VerifiedBadge,
  isProfileVerified,
} from '@/components/VerifiedBadge';
import styles from './page.module.css';

const AGE_GROUPS = [
  { label: '21 - 25', min: 21, max: 25 },
  { label: '26 - 30', min: 26, max: 30 },
  { label: '31 - 35', min: 31, max: 35 },
  { label: '36 - 40', min: 36, max: 40 },
  { label: '41 - 45', min: 41, max: 45 },
  { label: '46 - 50', min: 46, max: 50 },
  { label: '50+', min: 50, max: 70 },
];

type ProfilePhoto = {
  url?: string | null;
  privacy?: string | null;
};

type SearchProfile = {
  id: string;
  fullName?: string | null;
  occupation?: string | null;
  workLocation?: string | null;
  highestEducation?: string | null;
  kootam?: string | null;
  photos?: ProfilePhoto[] | null;
  verification?: { status?: string | null } | null;
};

type ProfileSearchResponse = {
  items?: SearchProfile[] | null;
};

type LoadStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'empty'
  | 'error'
  | 'locked';

type SearchFilters = {
  gender: string;
  ageGroup: string;
  district: string;
  education: string;
};

function ProfileCard({ profile }: { profile: SearchProfile }) {
  const photo = profile.photos?.[0];
  const photoIsPublic = Boolean(photo?.url) && photo?.privacy === 'PUBLIC';
  const verified = isProfileVerified(profile);
  const meta = [profile.occupation, profile.workLocation, profile.kootam]
    .filter(Boolean)
    .join(' · ');
  const education = profile.highestEducation?.trim();

  return (
    <article className={styles.profileCard}>
      <div className={styles.profileMedia}>
        {photoIsPublic ? (
          <img
            className={styles.profileImage}
            src={photo?.url ?? ''}
            alt={`${profile.fullName ?? 'வரன்'} புகைப்படம்`}
            loading="lazy"
          />
        ) : (
          <div className={styles.privatePhoto}>
            <span className={styles.privatePhotoMark} aria-hidden="true">
              ◇
            </span>
            <p>
              {photo?.url
                ? 'புகைப்படம் தனியுரிமையுடன்'
                : 'புகைப்படம் இல்லை'}
            </p>
          </div>
        )}
      </div>

      <div className={styles.profileBody}>
        <h3 className={styles.profileName}>
          {profile.fullName || 'சுயவிவரம்'}
          {verified ? <VerifiedBadge /> : null}
        </h3>
        {meta ? <p className={styles.profileMeta}>{meta}</p> : null}
        {education ? <p className={styles.profileEdu}>{education}</p> : null}
        <Link href={`/matches/${profile.id}`} className={styles.cardLink}>
          விவரம் காண்க
        </Link>
      </div>
    </article>
  );
}

export default function HomePage() {
  const { isReady, isAuthenticated } = useAuth();

  const [filters, setFilters] = useState<SearchFilters>({
    gender: '',
    ageGroup: '',
    district: '',
    education: '',
  });

  const [searchStatus, setSearchStatus] = useState<LoadStatus>('idle');
  const [results, setResults] = useState<SearchProfile[]>([]);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const [featuredStatus, setFeaturedStatus] = useState<LoadStatus>('loading');
  const [featured, setFeatured] = useState<SearchProfile[]>([]);

  const loadFeatured = useCallback(async () => {
    setFeaturedStatus('loading');
    try {
      const res = await api.get<ProfileSearchResponse>(
        '/profiles/search?page=1&pageSize=4',
      );
      const items = res.items ?? [];
      setFeatured(items);
      setFeaturedStatus(items.length > 0 ? 'ready' : 'empty');
    } catch (err) {
      const status = (err as { status?: number })?.status;
      setFeatured([]);
      setFeaturedStatus(
        status === 401 || status === 403 ? 'locked' : 'error',
      );
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (!isAuthenticated) {
      setFeaturedStatus('locked');
      return;
    }
    void loadFeatured();
  }, [isReady, isAuthenticated, loadFeatured]);

  function updateFilter<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }

  async function runSearch() {
    if (!isAuthenticated) {
      setSearchStatus('locked');
      return;
    }

    setSearchStatus('loading');
    try {
      const params = new URLSearchParams();
      params.set('page', '1');
      params.set('pageSize', '6');

      if (filters.gender) params.set('gender', filters.gender);
      if (filters.district) params.set('location', filters.district);
      if (filters.education.trim()) {
        params.set('education', filters.education.trim());
      }

      const age = AGE_GROUPS.find((group) => group.label === filters.ageGroup);
      if (age) {
        params.set('ageMin', String(age.min));
        params.set('ageMax', String(age.max));
      }

      const res = await api.get<ProfileSearchResponse>(
        `/profiles/search?${params.toString()}`,
      );
      const items = res.items ?? [];

      setResults(items);
      setSearchStatus(items.length > 0 ? 'ready' : 'empty');

      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      setResults([]);
      setSearchStatus(
        status === 401 || status === 403 ? 'locked' : 'error',
      );
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runSearch();
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளம்
            </p>
            <h1
              className={styles.title}
              aria-label="செங்குந்தர் கெட்டிமேளம்"
            >
              செங்குந்தர்
              <span className={styles.titleAccent}>கெட்டிமேளம்</span>
            </h1>
            <p className={styles.lead}>
              அன்புடை நெஞ்சம் கலந்திடும் தளம். சமூக நம்பிக்கையுடன்,
              தமிழ் மொழியில், உங்கள் வாழ்க்கைத் துணையைத் தேடுங்கள்.
            </p>
            <div className={styles.heroActions}>
              <Link href="/register" className={styles.primaryAction}>
                இப்போதே பதிவு செய்யுங்கள்
              </Link>
              <Link href="/matches" className={styles.secondaryAction}>
                வரன்களைத் தேடுங்கள்
              </Link>
            </div>
            <div className={styles.freeForWomen}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              பெண்களுக்கு அனைத்தும் இலவசம்
            </div>
            <p className={styles.heroNote}>
              கைபேசிக்கு வரும் 6 இலக்க OTP எண்ணை உள்ளிட்டு
              பாதுகாப்பாக உள்நுழையலாம்.
            </p>
          </div>

          <Card className={styles.heroPanel}>
            <CardBody className={styles.heroPanelBody}>
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className={styles.panelMark}
              />
              <p className={styles.panelLabel}>சமூக நம்பிக்கை</p>
              <h2 className={styles.panelTitle}>
                உங்கள் வரனை நம்பிக்கையுடன் தேடுங்கள்
              </h2>
              <ul className={styles.trustList}>
                <li className={styles.trustItem}>
                  <span className={styles.trustNumber}>01</span>
                  <div>
                    <strong className={styles.trustTitle}>
                      சுயவிவர மதிப்பாய்வு
                    </strong>
                    <p className={styles.trustCopy}>
                      சுயவிவரங்கள் நிர்வாகக் குழுவால் மதிப்பாய்வு
                      செய்யப்படுகின்றன.
                    </p>
                  </div>
                </li>
                <li className={styles.trustItem}>
                  <span className={styles.trustNumber}>02</span>
                  <div>
                    <strong className={styles.trustTitle}>
                      புகைப்படத் தனியுரிமை
                    </strong>
                    <p className={styles.trustCopy}>
                      உங்கள் தனியுரிமை அமைப்புகளின்படி படங்கள் காட்டப்படும்.
                    </p>
                  </div>
                </li>
                <li className={styles.trustItem}>
                  <span className={styles.trustNumber}>03</span>
                  <div>
                    <strong className={styles.trustTitle}>
                      தமிழ் மொழி வழிகாட்டல்
                    </strong>
                    <p className={styles.trustCopy}>
                      தெளிவான தமிழ் இடைமுகம், எல்லா திரைகளிலும்.
                    </p>
                  </div>
                </li>
              </ul>
            </CardBody>
          </Card>
        </div>
      </section>

      <section className={styles.searchSection} aria-labelledby="search-title">
        <div className="container">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>வரன் தேடல்</p>
            <h2 id="search-title" className={styles.sectionTitle}>
              உங்களுக்கான வரனைக் கண்டறியுங்கள்
            </h2>
            <p className={styles.sectionCopy}>
              மணமகன் அல்லது மணமகள், வயது, மாவட்டம் மற்றும் படிப்பைக்
              கொண்டு தேடுங்கள்.
            </p>
          </div>

          <form
            className={styles.searchCard}
            onSubmit={handleSearch}
            aria-labelledby="search-title"
          >
            <div className={styles.field}>
              <label htmlFor="search-gender" className={styles.label}>
                மணமகன் / மணமகள்
              </label>
              <select
                id="search-gender"
                name="gender"
                className={styles.select}
                value={filters.gender}
                onChange={(e) => updateFilter('gender', e.target.value)}
              >
                <option value="">அனைத்தும்</option>
                <option value="MALE">மணமகன்</option>
                <option value="FEMALE">மணமகள்</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="search-age" className={styles.label}>
                வயது
              </label>
              <select
                id="search-age"
                name="age"
                className={styles.select}
                value={filters.ageGroup}
                onChange={(e) => updateFilter('ageGroup', e.target.value)}
              >
                <option value="">அனைத்து வயது</option>
                {AGE_GROUPS.map((group) => (
                  <option key={group.label} value={group.label}>
                    {group.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="search-district" className={styles.label}>
                மாவட்டம்
              </label>
              <select
                id="search-district"
                name="district"
                className={styles.select}
                value={filters.district}
                onChange={(e) => updateFilter('district', e.target.value)}
              >
                <option value="">அனைத்து மாவட்டங்கள்</option>
                {TAMIL_DISTRICTS.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="search-education" className={styles.label}>
                படிப்பு
              </label>
              <input
                id="search-education"
                name="education"
                type="text"
                className={styles.input}
                placeholder="உ.ம். B.E, MBA"
                value={filters.education}
                onChange={(e) => updateFilter('education', e.target.value)}
              />
            </div>

            <div className={styles.searchAction}>
              <Button
                type="submit"
                size="lg"
                className={styles.searchButton}
                disabled={searchStatus === 'loading'}
                aria-busy={searchStatus === 'loading' || undefined}
              >
                {searchStatus === 'loading' ? (
                  <>
                    <span className={styles.spinner} aria-hidden="true" />
                    தேடுகிறது...
                  </>
                ) : (
                  'வரன் தேடுங்கள்'
                )}
              </Button>
              <p className={styles.searchHint}>
                தேடல் முடிவுகள் உங்கள் உள்நுழைவு அனுமதியின்படி
                காட்டப்படும்.
              </p>
            </div>
          </form>
        </div>
      </section>

      {searchStatus !== 'idle' ? (
        <section
          ref={resultsRef}
          className={styles.resultsSection}
          aria-labelledby="results-title"
          aria-live="polite"
        >
          <div className="container">
            <div className={styles.sectionHead}>
              <p className={styles.kicker}>முடிவுகள்</p>
              <h2 id="results-title" className={styles.sectionTitle}>
                தேடல் முடிவுகள்
              </h2>
            </div>

            {searchStatus === 'loading' ? (
              <>
                <p className={styles.visuallyHidden} role="status">
                  வரன்கள் தேடப்படுகின்றன...
                </p>
                <div className={styles.skeletonGrid} aria-hidden="true">
                  {[0, 1, 2, 3].map((item) => (
                    <div key={item} className={styles.skeletonCard} />
                  ))}
                </div>
              </>
            ) : null}

            {searchStatus === 'locked' ? (
              <div className={styles.stateBox}>
                <h3 className={styles.stateTitle}>
                  உள்நுழைந்து வரன்களைத் தேடுங்கள்
                </h3>
                <p className={styles.stateText}>
                  தேடல் முடிவுகளைப் பார்க்க கைபேசி OTP மூலம் பாதுகாப்பாக
                  உள்நுழையுங்கள்.
                </p>
                <div className={styles.stateActions}>
                  <Link href="/login" className={styles.inlineButton}>
                    உள்நுழைய
                  </Link>
                  <Link href="/register" className={styles.inlineLink}>
                    பதிவு செய்ய
                  </Link>
                </div>
              </div>
            ) : null}

            {searchStatus === 'error' ? (
              <div className={styles.stateBox} role="alert">
                <h3 className={styles.stateTitle}>
                  தேடலை முடிக்க முடியவில்லை
                </h3>
                <p className={styles.stateText}>
                  இணைப்பில் சிக்கல் இருக்கலாம். மீண்டும் முயற்சிக்கவும்.
                </p>
                <div className={styles.stateActions}>
                  <button
                    type="button"
                    className={styles.inlineButton}
                    onClick={() => void runSearch()}
                  >
                    மீண்டும் முயற்சி
                  </button>
                </div>
              </div>
            ) : null}

            {searchStatus === 'empty' ? (
              <div className={styles.stateBox}>
                <h3 className={styles.stateTitle}>மன்னிக்கவும்!</h3>
                <p className={styles.stateText}>
                  தங்கள் தேடலுக்குரிய வரன்கள் யாரும் இல்லை. வடிகட்டிகளை
                  மாற்றி மீண்டும் தேடுங்கள்.
                </p>
              </div>
            ) : null}

            {searchStatus === 'ready' ? (
              <div className={styles.profileGrid}>
                {results.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section
        className={styles.profilesSection}
        aria-labelledby="new-profiles-title"
        aria-busy={featuredStatus === 'loading' || undefined}
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>சமீபத்தில் இணைந்தவர்கள்</p>
            <h2 id="new-profiles-title" className={styles.sectionTitle}>
              புதிய வரன்கள்
            </h2>
          </div>

          {featuredStatus === 'loading' ? (
            <div className={styles.skeletonGrid} aria-hidden="true">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className={styles.skeletonCard} />
              ))}
            </div>
          ) : null}

          {featuredStatus === 'locked' ? (
            <div className={styles.stateBox}>
              <h3 className={styles.stateTitle}>
                உள்நுழைந்து புதிய வரன்களைக் காணுங்கள்
              </h3>
              <p className={styles.stateText}>
                கைபேசி OTP மூலம் பாதுகாப்பாக உள்நுழைந்து, சமீபத்தில்
                இணைந்த சுயவிவரங்களைப் பாருங்கள்.
              </p>
              <div className={styles.stateActions}>
                <Link href="/login" className={styles.inlineButton}>
                  உள்நுழைய
                </Link>
                <Link href="/register" className={styles.inlineLink}>
                  பதிவு செய்ய
                </Link>
              </div>
            </div>
          ) : null}

          {featuredStatus === 'error' ? (
            <div className={styles.stateBox} role="alert">
              <h3 className={styles.stateTitle}>
                இப்போது ஏற்ற இயலவில்லை
              </h3>
              <p className={styles.stateText}>மீண்டும் முயற்சிக்கவும்.</p>
              <div className={styles.stateActions}>
                <button
                  type="button"
                  className={styles.inlineButton}
                  onClick={() => void loadFeatured()}
                >
                  மீண்டும் முயற்சி
                </button>
              </div>
            </div>
          ) : null}

          {featuredStatus === 'empty' ? (
            <div className={styles.stateBox}>
              <h3 className={styles.stateTitle}>
                விரைவில் புதிய வரன்கள் இங்கே காட்டப்படும்
              </h3>
              <div className={styles.stateActions}>
                <Link href="/register" className={styles.inlineButton}>
                  இப்போதே பதிவு செய்யுங்கள்
                </Link>
                <Link href="/matches" className={styles.inlineLink}>
                  வரன்களைத் தேடுங்கள்
                </Link>
              </div>
            </div>
          ) : null}

          {featuredStatus === 'ready' ? (
            <div className={styles.profileGrid}>
              {featured.map((profile) => (
                <ProfileCard key={profile.id} profile={profile} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className="container">
          <div className={styles.closingCard}>
            <p className={styles.kicker}>தொடங்குங்கள்</p>
            <h2 id="closing-title" className={styles.closingTitle}>
              இன்றே உங்கள் பயணத்தைத் தொடங்குங்கள்
            </h2>
            <p className={styles.closingText}>
              செங்குந்தர் சமூகத்திற்கான திருமணத் தளத்தில் உங்கள்
              வரனைக் கண்டறியுங்கள்.
            </p>
            <div className={styles.closingActions}>
              <Link href="/register" className={styles.primaryAction}>
                பதிவு செய்யுங்கள்
              </Link>
              <Link href="/login" className={styles.secondaryAction}>
                உள்நுழையுங்கள்
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
