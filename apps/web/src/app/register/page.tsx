'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Card, CardBody, Input } from '@kettimelam/ui';
import { api, setApiAccessToken } from '@/lib/api';
import styles from '../auth.module.css';

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 12;
}

export default function RegisterPage() {
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  async function handleSendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!isValidPhone(phone)) {
      setError('தயவுசெய்து சரியான கைபேசி எண்ணை உள்ளிடுங்கள்.');
      return;
    }

    setIsSending(true);

    try {
      await api.post('/auth/otp/request', { phone });
      setStep('otp');
      setSuccess(
        'உங்கள் கைபேசிக்கு 6 இலக்கக் குறியீடு அனுப்பப்பட்டது. அதை உள்ளிடுங்கள்.',
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'குறியீட்டை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      );
    } finally {
      setIsSending(false);
    }
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('6 இலக்கக் குறியீட்டை மட்டும் உள்ளிடுங்கள்.');
      return;
    }

    setIsRegistering(true);

    try {
      const res = await api.post<{
        tokens: { accessToken: string };
      }>('/auth/otp/verify', { phone, otp });

      setApiAccessToken(res.tokens.accessToken);
      router.push('/profile');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'பதிவு செய்ய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      );
    } finally {
      setIsRegistering(false);
    }
  }

  function changePhone() {
    setStep('phone');
    setOtp('');
    setError('');
    setSuccess('');
  }

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <aside className={styles.aside} aria-label="செங்குந்தர் கெட்டிமேளம்">
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className={styles.asideMark}
          />
          <p className={styles.asideLabel}>செங்குந்தர் சமூகம்</p>
          <h2 className={styles.asideTitle}>
            அன்புடை நெஞ்சம் கலந்திடும் தளம்
          </h2>
          <p className={styles.asideText}>
            உங்கள் வாழ்க்கைத் துணையை இங்கே கண்டறியுங்கள்.
          </p>

          <ul className={styles.asideList}>
            <li className={styles.asideListItem}>
              கைபேசி OTP மூலம் எளிய பதிவு
            </li>
            <li className={styles.asideListItem}>
              தமிழ் மொழியில் தெளிவான வழிகாட்டல்
            </li>
            <li className={styles.asideListItem}>
              தனியுரிமை மதிக்கப்படும் சுயவிவரப் பார்வை
            </li>
          </ul>
        </aside>

        <Card className={styles.card}>
          <CardBody className={styles.cardBody}>
            <div className={styles.brand}>
              <span className={styles.brandTamil}>செங்குந்தர் கெட்டிமேளம்</span>
              <span className={styles.brandEnglish}>Sengunthar Kettimelam</span>
            </div>

            <p className={styles.eyebrow}>புதிய தொடக்கம்</p>
            <h1 className={styles.title}>புதிய கணக்கை உருவாக்குங்கள்</h1>
            <p className={styles.subtitle}>
              உங்கள் கைபேசி எண்ணை உள்ளிட்டு, OTP மூலம் கணக்கை
              உருவாக்குங்கள்.
            </p>

            <div
              style={{
                padding: '14px 18px',
                margin: '20px 0 0',
                background: '#FFF7DC',
                border: '1px solid #E8C96A',
                borderRadius: '12px',
                textAlign: 'center',
              }}
            >
              <strong
                style={{
                  color: '#6B4E00',
                  fontSize: '15px',
                  display: 'block',
                  marginBottom: '4px',
                }}
              >
                🎉 பெண் பயனர்களுக்கு 100% இலவசம்
              </strong>
              <span
                style={{
                  color: '#6B4E00',
                  fontSize: '13px',
                  lineHeight: '1.5',
                  display: 'block',
                }}
              >
                பதிவு, தேடல், விருப்பங்கள், அரட்டை — அனைத்தும்
                கட்டணமில்லாமல்
              </span>
            </div>

            <div className={styles.steps} aria-hidden="true">
              <span
                className={`${styles.step} ${
                  step === 'phone' ? styles.stepActive : ''
                }`}
              />
              <span
                className={`${styles.step} ${
                  step === 'otp' ? styles.stepActive : ''
                }`}
              />
            </div>

            {error ? (
              <div className={styles.errorBanner} role="alert">
                {error}
              </div>
            ) : null}

            {success ? (
              <div className={styles.successBanner} role="status">
                {success}
              </div>
            ) : null}

            {step === 'phone' ? (
              <form className={styles.form} onSubmit={handleSendOtp}>
                <div className={styles.field}>
                  <label htmlFor="register-phone" className={styles.label}>
                    கைபேசி எண்
                  </label>
                  <Input
                    id="register-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={styles.input}
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={
                      error
                        ? 'register-phone-hint register-error'
                        : 'register-phone-hint'
                    }
                  />
                  <p id="register-phone-hint" className={styles.hint}>
                    +91 உடன் அல்லது 10 இலக்க எண்ணாக உள்ளிடலாம்.
                  </p>
                  {error ? (
                    <p id="register-error" className={styles.hint}>
                      {error}
                    </p>
                  ) : null}
                </div>

                <div className={styles.actions}>
                  <Button
                    type="submit"
                    size="lg"
                    className={styles.submit}
                    disabled={isSending}
                    aria-busy={isSending || undefined}
                  >
                    {isSending ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        அனுப்புகிறது...
                      </>
                    ) : (
                      'குறியீட்டை அனுப்புங்கள்'
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              <form className={styles.form} onSubmit={handleRegister}>
                <div className={styles.field}>
                  <label htmlFor="register-otp" className={styles.label}>
                    6 இலக்கக் குறியீடு
                  </label>
                  <Input
                    id="register-otp"
                    name="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]*"
                    maxLength={6}
                    className={`${styles.input} ${styles.otpInput}`}
                    placeholder="123456"
                    value={otp}
                    onChange={(event) => setOtp(event.target.value)}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={
                      error
                        ? 'register-otp-hint register-error'
                        : 'register-otp-hint'
                    }
                  />
                  <p id="register-otp-hint" className={styles.hint}>
                    உங்கள் கைபேசிக்கு வந்த 6 இலக்கக் குறியீட்டை
                    உள்ளிடுங்கள்.
                  </p>
                  {error ? (
                    <p id="register-error" className={styles.hint}>
                      {error}
                    </p>
                  ) : null}
                </div>

                <div className={styles.actions}>
                  <Button
                    type="submit"
                    size="lg"
                    className={styles.submit}
                    disabled={isRegistering}
                    aria-busy={isRegistering || undefined}
                  >
                    {isRegistering ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        பதிவு செய்கிறது...
                      </>
                    ) : (
                      'சரிபார்த்து பதிவு செய்யுங்கள்'
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className={styles.backButton}
                    onClick={changePhone}
                    disabled={isRegistering}
                  >
                    கைபேசி எண்ணை மாற்றுங்கள்
                  </Button>
                </div>
              </form>
            )}

            <p className={styles.footer}>
              ஏற்கனவே கணக்கு உள்ளதா?{' '}
              <Link href="/login" className={styles.link}>
                உள்நுழையுங்கள்
              </Link>
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
