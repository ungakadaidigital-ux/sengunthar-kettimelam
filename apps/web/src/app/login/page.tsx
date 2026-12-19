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

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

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

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('6 இலக்கக் குறியீட்டை மட்டும் உள்ளிடுங்கள்.');
      return;
    }

    setIsVerifying(true);

    try {
      const res = await api.post<{
        tokens: { accessToken: string };
        user: { role: string };
      }>('/auth/otp/verify', { phone, otp });

      setApiAccessToken(res.tokens.accessToken);
      router.push('/dashboard');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'குறியீடு சரிபார்ப்பு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.',
      );
    } finally {
      setIsVerifying(false);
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
            சமூக நம்பிக்கையுடன், தமிழ் மொழியில், உங்கள் வாழ்க்கைத்
            துணையைத் தேடுங்கள்.
          </p>

          <ul className={styles.asideList}>
            <li className={styles.asideListItem}>
              கைபேசி OTP மூலம் பாதுகாப்பான உள்நுழைவு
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

            <p className={styles.eyebrow}>மீண்டும் வருக</p>
            <h1 className={styles.title}>உள்நுழையுங்கள்</h1>
            <p className={styles.subtitle}>
              உங்கள் கைபேசி எண்ணை உள்ளிட்டு, OTP மூலம் பாதுகாப்பாக
              உள்நுழையுங்கள்.
            </p>

            <div
              style={{
                padding: '12px 16px',
                margin: '18px 0 0',
                background: '#FFF7DC',
                border: '1px solid #E8C96A',
                borderRadius: '10px',
                textAlign: 'center',
              }}
            >
              <strong style={{ color: '#6B4E00', fontSize: '14px' }}>
                🎉 பெண் பயனர்களுக்கு அனைத்தும் இலவசம்
              </strong>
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
                  <label htmlFor="login-phone" className={styles.label}>
                    கைபேசி எண்
                  </label>
                  <Input
                    id="login-phone"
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
                      error ? 'login-phone-hint login-error' : 'login-phone-hint'
                    }
                  />
                  <p id="login-phone-hint" className={styles.hint}>
                    +91 உடன் அல்லது 10 இலக்க எண்ணாக உள்ளிடலாம்.
                  </p>
                  {error ? (
                    <p id="login-error" className={styles.hint}>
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
              <form className={styles.form} onSubmit={handleVerify}>
                <div className={styles.field}>
                  <label htmlFor="login-otp" className={styles.label}>
                    6 இலக்கக் குறியீடு
                  </label>
                  <Input
                    id="login-otp"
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
                      error ? 'login-otp-hint login-error' : 'login-otp-hint'
                    }
                  />
                  <p id="login-otp-hint" className={styles.hint}>
                    உங்கள் கைபேசிக்கு வந்த 6 இலக்கக் குறியீட்டை
                    உள்ளிடுங்கள்.
                  </p>
                  {error ? (
                    <p id="login-error" className={styles.hint}>
                      {error}
                    </p>
                  ) : null}
                </div>

                <div className={styles.actions}>
                  <Button
                    type="submit"
                    size="lg"
                    className={styles.submit}
                    disabled={isVerifying}
                    aria-busy={isVerifying || undefined}
                  >
                    {isVerifying ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        சரிபார்க்கிறது...
                      </>
                    ) : (
                      'சரிபார்த்து உள்நுழையுங்கள்'
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className={styles.backButton}
                    onClick={changePhone}
                    disabled={isVerifying}
                  >
                    கைபேசி எண்ணை மாற்றுங்கள்
                  </Button>
                </div>
              </form>
            )}

            <p className={styles.footer}>
              புதிய கணக்கு தேவையா?{' '}
              <Link href="/register" className={styles.link}>
                பதிவு செய்யுங்கள்
              </Link>
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
