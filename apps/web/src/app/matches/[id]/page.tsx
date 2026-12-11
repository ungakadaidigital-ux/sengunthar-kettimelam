import { Metadata } from 'next';
import ProfileClient from './ProfileClient';

async function getProfileData(id: string) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const res = await fetch(`${apiUrl}/api/v1/profiles/public/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  } catch (err) {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const profile = await getProfileData(id);

  if (!profile) {
    return { title: 'Profile Not Found | Sengunthar Kettimelam' };
  }

  return {
    title: `${profile.fullName} - ${profile.occupation || 'Profile'} | Sengunthar Kettimelam`,
    description: `Find ${profile.fullName}, a ${profile.highestEducation || 'qualified'} ${profile.occupation || 'professional'} from ${profile.city || 'Tamil Nadu'}. Search for your perfect match on Sengunthar Kettimelam.`,
    openGraph: {
      title: `${profile.fullName} | Sengunthar Matrimony`,
      description: `${profile.fullName} from ${profile.city}. Find your perfect life partner today.`,
      type: 'profile',
    },
  };
}

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProfileClient id={id} />;
}
