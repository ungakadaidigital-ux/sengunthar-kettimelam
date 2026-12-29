'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import {
  TAMIL_DISTRICTS,
  EDUCATION_OPTIONS,
  OCCUPATION_OPTIONS,
  EMPLOYED_IN_OPTIONS,
  DIET_OPTIONS,
  SMOKING_OPTIONS,
  DRINKING_OPTIONS,
  PHYSICAL_STATUS_OPTIONS,
} from '@/lib/form-suggestions';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  fontFamily: 'inherit',
  fontSize: '15px',
};

const labelStyle: React.CSSProperties = {
  fontWeight: 'bold',
  display: 'block',
  marginBottom: '8px',
};

const helperStyle: React.CSSProperties = {
  margin: '4px 0 0 0',
  fontSize: '12px',
  color: '#6B5B52',
  lineHeight: 1.5,
};

const sectionHeadStyle: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#7B1E3A',
  margin: '8px 0 0 0',
  paddingTop: '16px',
  borderTop: '1px solid #E5D9D3',
};

export default function EditProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isExisting, setIsExisting] = useState(false);
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    gender: 'MALE',
    dob: '',
    maritalStatus: 'NEVER_MARRIED',
    heightCm: '',
    kootam: '',
    subCaste: '',
    education: '',
    occupation: '',
    companyName: '',
    employedIn: '',
    annualIncome: '',
    diet: '',
    smoking: '',
    drinking: '',
    physicalStatus: '',
    workLocation: '',
    city: '',
    state: '',
    pincode: '',
    aboutMe: '',
  });

  useEffect(() => {
    api
      .get<any>('/profiles/me')
      .then((res) => {
        if (res) {
          setForm({
            fullName: res.fullName || '',
            gender: res.gender || 'MALE',
            dob: res.dob
              ? new Date(res.dob).toISOString().split('T')[0]
              : '',
            maritalStatus: res.maritalStatus || 'NEVER_MARRIED',
            heightCm: res.heightCm?.toString() || '',
            kootam: res.kootam || '',
            subCaste: res.subCaste || '',
            education: res.highestEducation || '',
            occupation: res.occupation || '',
            companyName: res.companyName || '',
            employedIn: res.employedIn || '',
            annualIncome: res.annualIncome?.toString() || '',
            diet: res.diet || '',
            smoking: res.smoking || '',
            drinking: res.drinking || '',
            physicalStatus: res.physicalStatus || '',
            workLocation: res.workLocation || '',
            city: res.city || '',
            state: res.state || '',
            pincode: res.pincode || '',
            aboutMe: res.aboutMe || '',
          });
          setIsExisting(true);
        }
      })
      .catch(() => {
        setIsExisting(false);
      })
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');

    try {
      const { education, ...rest } = form;

      const payload = {
        ...rest,
        highestEducation: education || null,
        heightCm: form.heightCm ? parseInt(form.heightCm) : null,
        annualIncome: form.annualIncome ? parseInt(form.annualIncome) : null,
        kootam: form.kootam || null,
        subCaste: form.subCaste || null,
        companyName: form.companyName || null,
        employedIn: form.employedIn || null,
        diet: form.diet || null,
        smoking: form.smoking || null,
        drinking: form.drinking || null,
        physicalStatus: form.physicalStatus || null,
        workLocation: form.workLocation || null,
        city: form.city || null,
        state: form.state || null,
        pincode: form.pincode || null,
        occupation: form.occupation || null,
        aboutMe: form.aboutMe || null,
        dob: new Date(form.dob).toISOString(),
      };

      if (isExisting) {
        await api.patch('/profiles', payload);
      } else {
        await api.post('/profiles', payload);
      }

      setMessage('சுயவிவரம் வெற்றிகரமாகச் சேமிக்கப்பட்டது!');
      setTimeout(() => router.push('/profile'), 2000);
    } catch (err: any) {
      setMessage(
        err.message || 'சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <p
        style={{
          textAlign: 'center',
          marginTop: '50px',
          color: '#7B1E3A',
        }}
      >
        லோடு செய்யப்படுகிறது...
      </p>
    );
  }

  return (
    <div style={{ maxWidth: '640px', margin: '40px auto', padding: '0 24px' }}>
      <h1
        style={{
          fontSize: '24px',
          color: '#7B1E3A',
          marginBottom: '24px',
          fontWeight: 'bold',
        }}
      >
        சுயவிவரத்தைத் திருத்து
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <datalist id="edit-education-options">
          {EDUCATION_OPTIONS.map((e) => (
            <option key={e} value={e} />
          ))}
        </datalist>
        <datalist id="edit-occupation-options">
          {OCCUPATION_OPTIONS.map((o) => (
            <option key={o} value={o} />
          ))}
        </datalist>
        <datalist id="edit-location-options">
          {TAMIL_DISTRICTS.map((d) => (
            <option key={d} value={d} />
          ))}
        </datalist>
        <datalist id="edit-employed-in-options">
          {EMPLOYED_IN_OPTIONS.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
        <datalist id="edit-diet-options">
          {DIET_OPTIONS.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
        <datalist id="edit-smoking-options">
          {SMOKING_OPTIONS.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
        <datalist id="edit-drinking-options">
          {DRINKING_OPTIONS.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
        <datalist id="edit-physical-options">
          {PHYSICAL_STATUS_OPTIONS.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>

        {/* ---------- அடிப்படை ---------- */}
        <div>
          <label htmlFor="edit-fullName" style={labelStyle}>
            முழு பெயர் *
          </label>
          <input
            id="edit-fullName"
            required
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-gender" style={labelStyle}>
            பாலினம் *
          </label>
          <select
            id="edit-gender"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            style={inputStyle}
          >
            <option value="MALE">ஆண்</option>
            <option value="FEMALE">பெண்</option>
          </select>
        </div>

        <div>
          <label htmlFor="edit-dob" style={labelStyle}>
            பிறந்த தேதி *
          </label>
          <input
            id="edit-dob"
            required
            type="date"
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-maritalStatus" style={labelStyle}>
            திருமண நிலை
          </label>
          <select
            id="edit-maritalStatus"
            value={form.maritalStatus}
            onChange={(e) =>
              setForm({ ...form, maritalStatus: e.target.value })
            }
            style={inputStyle}
          >
            <option value="NEVER_MARRIED">திருமணமாகவில்லை</option>
            <option value="DIVORCED">விவாகரத்து</option>
            <option value="WIDOWED">விதவை / விதுரர்</option>
          </select>
        </div>

        <div>
          <label htmlFor="edit-heightCm" style={labelStyle}>
            உயரம் (செ.மீ)
          </label>
          <input
            id="edit-heightCm"
            type="number"
            inputMode="numeric"
            min={100}
            value={form.heightCm}
            onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
            style={inputStyle}
          />
        </div>

        {/* ---------- சமூகம் ---------- */}
        <h2 style={sectionHeadStyle}>குலம் / சமூகம்</h2>

        <div>
          <label htmlFor="edit-kootam" style={labelStyle}>
            கூத்தம் (குலம்)
          </label>
          <input
            id="edit-kootam"
            type="text"
            placeholder="உ.ம். காரியம், கணக்கன், மூப்பன்"
            value={form.kootam}
            onChange={(e) => setForm({ ...form, kootam: e.target.value })}
            style={inputStyle}
          />
          <p style={helperStyle}>
            உங்கள் குடும்பத்தின் கூத்தம் பெயரை உள்ளிடுங்கள்.
          </p>
        </div>

        <div>
          <label htmlFor="edit-subCaste" style={labelStyle}>
            உட்பிரிவு (உட்பிரிவு இருந்தால்)
          </label>
          <input
            id="edit-subCaste"
            type="text"
            value={form.subCaste}
            onChange={(e) => setForm({ ...form, subCaste: e.target.value })}
            style={inputStyle}
          />
        </div>

        {/* ---------- கல்வி & தொழில் ---------- */}
        <h2 style={sectionHeadStyle}>கல்வி & தொழில்</h2>

        <div>
          <label htmlFor="edit-education" style={labelStyle}>
            உயர் கல்வி
          </label>
          <input
            id="edit-education"
            type="text"
            list="edit-education-options"
            placeholder="உ.ம். B.E, MBA"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-occupation" style={labelStyle}>
            தொழில்
          </label>
          <input
            id="edit-occupation"
            type="text"
            list="edit-occupation-options"
            placeholder="உ.ம். பொறியாளர்"
            value={form.occupation}
            onChange={(e) => setForm({ ...form, occupation: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-companyName" style={labelStyle}>
            நிறுவனம் / பணியிடம்
          </label>
          <input
            id="edit-companyName"
            type="text"
            placeholder="உ.ம். TCS, அரசு அலுவலகம்"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-employedIn" style={labelStyle}>
            பணி வகை
          </label>
          <input
            id="edit-employedIn"
            type="text"
            list="edit-employed-in-options"
            placeholder="உ.ம். தனியார்"
            value={form.employedIn}
            onChange={(e) => setForm({ ...form, employedIn: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-annualIncome" style={labelStyle}>
            வருடாந்திர வருமானம் (₹ இல்)
          </label>
          <input
            id="edit-annualIncome"
            type="number"
            inputMode="numeric"
            min={0}
            step={10000}
            placeholder="உ.ம். 600000"
            value={form.annualIncome}
            onChange={(e) =>
              setForm({ ...form, annualIncome: e.target.value })
            }
            style={inputStyle}
          />
          <p style={helperStyle}>
            உ.ம். 600000 = ₹6 லட்சம். உங்களுக்கு விருப்பமில்லையென்றால்
            காலியாக விடுங்கள்.
          </p>
        </div>

        {/* ---------- வாழ்க்கைமுறை ---------- */}
        <h2 style={sectionHeadStyle}>வாழ்க்கைமுறை</h2>

        <div>
          <label htmlFor="edit-diet" style={labelStyle}>
            உணவுப் பழக்கம்
          </label>
          <input
            id="edit-diet"
            type="text"
            list="edit-diet-options"
            placeholder="உ.ம். சைவம்"
            value={form.diet}
            onChange={(e) => setForm({ ...form, diet: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-smoking" style={labelStyle}>
            புகைப்பிடிக்கிறாரா?
          </label>
          <input
            id="edit-smoking"
            type="text"
            list="edit-smoking-options"
            placeholder="உ.ம். இல்லை"
            value={form.smoking}
            onChange={(e) => setForm({ ...form, smoking: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-drinking" style={labelStyle}>
            மது அருந்துகிறாரா?
          </label>
          <input
            id="edit-drinking"
            type="text"
            list="edit-drinking-options"
            placeholder="உ.ம். இல்லை"
            value={form.drinking}
            onChange={(e) => setForm({ ...form, drinking: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-physicalStatus" style={labelStyle}>
            உடல் நிலை
          </label>
          <input
            id="edit-physicalStatus"
            type="text"
            list="edit-physical-options"
            placeholder="உ.ம். சாதாரணம்"
            value={form.physicalStatus}
            onChange={(e) =>
              setForm({ ...form, physicalStatus: e.target.value })
            }
            style={inputStyle}
          />
        </div>

        {/* ---------- இருப்பிடம் ---------- */}
        <h2 style={sectionHeadStyle}>இருப்பிடம்</h2>

        <div>
          <label htmlFor="edit-workLocation" style={labelStyle}>
            பணி இருப்பிடம்
          </label>
          <input
            id="edit-workLocation"
            type="text"
            list="edit-location-options"
            placeholder="உ.ம். சென்னை"
            value={form.workLocation}
            onChange={(e) =>
              setForm({ ...form, workLocation: e.target.value })
            }
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-city" style={labelStyle}>
            சொந்த ஊர் / நகரம்
          </label>
          <input
            id="edit-city"
            type="text"
            list="edit-location-options"
            placeholder="உ.ம். நாமக்கல்"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-state" style={labelStyle}>
            மாநிலம்
          </label>
          <input
            id="edit-state"
            type="text"
            placeholder="உ.ம். தமிழ்நாடு"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="edit-pincode" style={labelStyle}>
            அஞ்சல் குறியீடு (Pincode)
          </label>
          <input
            id="edit-pincode"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={form.pincode}
            onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            style={inputStyle}
          />
        </div>

        {/* ---------- என்னைப் பற்றி ---------- */}
        <h2 style={sectionHeadStyle}>என்னைப் பற்றி</h2>

        <div>
          <label htmlFor="edit-aboutMe" style={labelStyle}>
            சிறு அறிமுகம்
          </label>
          <textarea
            id="edit-aboutMe"
            rows={4}
            value={form.aboutMe}
            onChange={(e) => setForm({ ...form, aboutMe: e.target.value })}
            style={inputStyle}
          ></textarea>
        </div>

        {message && (
          <p
            style={{
              color: message.includes('வெற்றிகரமாக') ? 'green' : 'red',
              textAlign: 'center',
              fontWeight: 'bold',
            }}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          style={{
            width: '100%',
            padding: '12px',
            background: '#7B1E3A',
            color: '#fff',
            borderRadius: '6px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {isSaving ? 'சேமிக்கப்படுகிறது...' : 'சேமி'}
        </button>
      </form>
    </div>
  );
}
