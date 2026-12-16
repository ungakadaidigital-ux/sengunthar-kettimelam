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
import styles from './page.module.css';

const DISTRICTS = [
  'அரியலூர்',
  'சென்னை',
  'கோயம்புத்தூர்',
  'கடலூர்',
  'தர்மபுரி',
  'திண்டுக்கல்',
  'ஈரோடு',
  'கன்னியாகுமரி',
  'கரூர்',
  'கிருஷ்ணகிரி',
  'மதுரை',
  'நாகப்பட்டினம்',
  'நாமக்கல்',
  'நீலகிரி',
  'பெரம்பலூர்',
  'புதுக்கோட்டை',
  'ராமநாதபுரம்',
  'சேலம்',
  'சிவகங்கை',
  'தஞ்சாவூர்',
  'தேனி',
  'தூத்துக்குடி',
  'திருச்சி',
  'திருவள்ளூர்',
  'திருவாரூர்',
  'திருப்பூர்',
  'திருநெல்வேலி',
  'திருப்பத்தூர்',
  'வேலூர்',
  'விழுப்புரம்',
  'விருதுநகர்',
  'செங்கல்பட்டு',
  'ராணிப்பேட்டை',
  'மயிலாடுதுறை',
  'கள்ளக்குறிச்சி',
  'தென்காசி',
];

const NAKSHATRAMS = [
  'அஸ்வினி',
  'பரணி',
  'கார்த்திகை',
  'ரோகிணி',
  'மிருகசீரிஷம்',
  'திருவாதிரை',
  'புனர்பூசம்',
  'பூசம்',
  'ஆயில்யம்',
  'மகம்',
  'பூரம்',
  'உத்திரம்',
  'ஹஸ்தம்',
  'சித்திரை',
  'சுவாதி',
  'விசாகம்',
  'அனுஷம்',
  'கேட்டை',
  'மூலம்',
  'பூராடம்',
  'உத்திராடம்',
  'திருவோணம்',
  'அவிட்டம்',
  'சதயம்',
  'பூரட்டாதி',
  'உத்திரட்டாதி',
  'ரேவதி',
];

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
  photos?: ProfilePhoto[] | null;
};

type ProfileSearchResponse = {
  items?: SearchProfile[] | null;
};

type LoadStatus = 'idle' | 'loading' | 'ready' | 'empty' | 'error';

type SearchFilters = {
  gender: string;
  ageGroup: string;
  nakshatram: string;
  district: string;
};

function ProfileCard({ profile }: { profile: SearchProfile }) {
  const photo = profile.photos?.[0];
  const photoIsPublic = Boolean(photo?.url) && photo?.privacy === 'PUBLIC';
  const meta = [profile.occupation, profile.workLocation]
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
  const [filters, setFilters] = useState<SearchFilters>({
    gender: '',
    ageGroup: '',
    nakshatram: '',
    district: '',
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
    } catch {
      setFeatured([]);
      setFeaturedStatus('error');
    }
  }, []);

  useEffect(() => {
    void loadFeatured();
  }, [loadFeatured]);

  function updateFilter<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }

  async function runSearch() {
    setSearchStatus('loading');

    try {
      const params = new URLSearchParams();
      params.set('page', '1');
      params.set('pageSize', '6');

      if (filters.gender) {
        params.set('gender', filters.gender);
      }
      if (filters.district) {
        params.set('location', filters.district);
      }
      if (filters.nakshatram) {
        params.set('nakshatram', filters.nakshatram);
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
    } catch {
      setResults([]);
      setSearchStatus('error');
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

            <h1 className={styles.title}>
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

            <p className={styles.heroNote}>
              கைபேசி OTP மூலம் பாதுகாப்பான உள்நுழைவு
            </p>
          </div>

          <Card className={styles.heroPanel}>
            <CardBody className={styles.heroPanelBody}>
              <div className={styles.panelMark} aria-hidden="true">
                கெ
              </div>
              <p className={styles.panelLabel}>சமூக நம்பிக்கை</p>
              <h2 className={styles.panelTitle}>
                உங்கள் வரனை நம்பிக்கையுடன் தேடுங்கள்
              </h2>

              <ul className={styles.trustList}>
                <li className={styles.trustItem}>
                  <span className={styles.trustNumber}>01</span>
                  <div>
                    <strong className={styles.trustTitle}>
                      சுயவிவரச் சரிபார்ப்பு
                    </strong>
                    <p className={styles.trustCopy}>
                      நிர்வாகக் குழு சரிபார்ப்பு நடைமுறை.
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

      <section
        className={styles.searchSection}
        aria-labelledby="search-title"
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>வரன் தேடல்</p>
            <h2 id="search-title" className={styles.sectionTitle}>
              உங்களுக்கான வரனைக் கண்டறியுங்கள்
            </h2>
            <p className={styles.sectionCopy}>
              மணமகன் அல்லது மணமகள், வயது, நட்சத்திரம் மற்றும்
              மாவட்டத்தைக் கொண்டு தேடுங்கள்.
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
                onChange={(event) =>
                  updateFilter('gender', event.target.value)
                }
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
                onChange={(event) =>
                  updateFilter('ageGroup', event.target.value)
                }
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
              <label htmlFor="search-nakshatram" className={styles.label}>
                நட்சத்திரம்
              </label>
              <select
                id="search-nakshatram"
                name="nakshatram"
                className={styles.select}
                value={filters.nakshatram}
                onChange={(event) =>
                  updateFilter('nakshatram', event.target.value)
                }
              >
                <option value="">அனைத்து நட்சத்திரம்</option>
                {NAKSHATRAMS.map((nakshatram) => (
                  <option key={nakshatram} value={nakshatram}>
                    {nakshatram}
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
                onChange={(event) =>
                  updateFilter('district', event.target.value)
                }
              >
                <option value="">அனைத்து மாவட்டங்கள்</option>
                {DISTRICTS.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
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
                  'வரன் தேடு'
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

            {searchStatus === 'error' ? (
              <div className={styles.stateBox} role="alert">
                <h3 className={styles.stateTitle}>
                  தேடலை முடிக்க முடியவில்லை
                </h3>
                <p className={styles.stateText}>
                  உள்நுழைவு தேவைப்படலாம் அல்லது இணைப்பில் சிக்கல்
                  இருக்கலாம். மீண்டும் முயற்சிக்கவும்.
                </p>
                <div className={styles.stateActions}>
                  <button
                    type="button"
                    className={styles.inlineButton}
                    onClick={() => void runSearch()}
                  >
                    மீண்டும் முயற்சி
                  </button>
                  <Link href="/login" className={styles.inlineLink}>
                    உள்நுழைய
                  </Link>
                </div>
              </div>
            ) : null}

            {searchStatus === 'empty' ? (
              <div className={styles.stateBox}>
                <h3 className={styles.stateTitle}>
                  மன்னிக்கவும்!
                </h3>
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
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>சமீபத்திய வரன்கள்</p>
            <h2 id="new-profiles-title" className={styles.sectionTitle}>
              புதிய வரன்கள்
            </h2>
            <p className={styles.sectionCopy}>
              API-இல் இருந்து நேரடியாகப் பெறப்படும் சமீபத்திய
              சுயவிவரங்கள்.
            </p>
          </div>

          {featuredStatus === 'loading' ? (
            <div className={styles.skeletonGrid} aria-hidden="true">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className={styles.skeletonCard} />
              ))}
            </div>
          ) : null}

          {featuredStatus === 'error' ? (
            <div className={styles.stateBox} role="alert">
              <h3 className={styles.stateTitle}>
                புதிய வரன்களைப் பெற முடியவில்லை
              </h3>
              <p className={styles.stateText}>
                உள்நுழைவு தேவைப்படலாம் அல்லது இணைப்பில் சிக்கல்
                இருக்கலாம்.
              </p>
              <div className={styles.stateActions}>
                <button
                  type="button"
                  className={styles.inlineButton}
                  onClick={() => void loadFeatured()}
                >
                  மீண்டும் முயற்சி
                </button>
                <Link href="/login" className={styles.inlineLink}>
                  உள்நுழைய
                </Link>
              </div>
            </div>
          ) : null}

          {featuredStatus === 'empty' ? (
            <div className={styles.stateBox}>
              <h3 className={styles.stateTitle}>
                இன்னும் வரன்கள் பதிவாகவில்லை
              </h3>
              <p className={styles.stateText}>
                சமீபத்திய சுயவிவரங்கள் வந்ததும் இங்கே தோன்றும்.
              </p>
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

      <section
        className={styles.trustSection}
        aria-labelledby="trust-title"
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>நம்பிக்கை</p>
            <h2 id="trust-title" className={styles.sectionTitle}>
              சமூகத்தின் நம்பிக்கையுடன் கட்டப்பட்ட தளம்
            </h2>
          </div>

          <div className={styles.trustGrid}>
            <article className={styles.trustCard}>
              <span className={styles.trustIndex}>01</span>
              <h3 className={styles.trustCardTitle}>சுயவிவரச் சரிபார்ப்பு</h3>
              <p className={styles.trustCardText}>
                சுயவிவரங்கள் நிர்வாகக் குழு சரிபார்ப்பு நடைமுறையின்
                கீழ் மதிப்பாய்வு செய்யப்படுகின்றன.
              </p>
            </article>

            <article className={styles.trustCard}>
              <span className={styles.trustIndex}>02</span>
              <h3 className={styles.trustCardTitle}>புகைப்படத் தனியுரிமை</h3>
              <p className={styles.trustCardText}>
                புகைப்படங்கள் மற்றும் தனிப்பட்ட தகவல்கள் உங்கள்
                தனியுரிமை அமைப்புகளின்படி காட்டப்படுகின்றன.
              </p>
            </article>

            <article className={styles.trustCard}>
              <span className={styles.trustIndex}>03</span>
              <h3 className={styles.trustCardTitle}>தமிழ் மொழி ஆதரவு</h3>
              <p className={styles.trustCardText}>
                தேடல், பதிவு மற்றும் உள்நுழைவு ஆகியவை தமிழில்
                எளிமையாக வழிநடத்தப்படுகின்றன.
              </p>
            </article>
          </div>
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
                பதிவு செய்ய
              </Link>
              <Link href="/login" className={styles.secondaryAction}>
                உள்நுழைய
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
