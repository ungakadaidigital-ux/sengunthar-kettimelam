import { PrismaClient, PlanInterval, UserRole, UserStatus } from '@prisma/client';

const prisma = new PrismaClient();

// ⚠️ Admin phone-ஐ production-க்கு முன் மாற்றுங்கள்
const ADMIN_PHONE = process.env.ADMIN_SEED_PHONE ?? '9000000000';
const ADMIN_EMAIL = process.env.ADMIN_SEED_EMAIL ?? undefined;

async function main() {
  // ---------- Matrimony Plans ----------
  await prisma.plan.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Free',
      price: 0,
      interval: PlanInterval.MONTHLY,
      features: {
        contactViewLimit: 0,
        directChat: false,
        photoAccess: 'PROTECTED',
      },
    },
  });

  await prisma.plan.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      name: 'Premium Gold',
      price: 2999,
      interval: PlanInterval.MONTHLY,
      features: {
        contactViewLimit: 'Unlimited',
        directChat: true,
        photoAccess: 'PUBLIC',
        horoscopeMatching: true,
      },
    },
  });

  console.log('✔ Plans ensured: Free, Premium Gold');

  // ---------- Admin User (idempotent) ----------
  const admin = await prisma.user.upsert({
    where: { phone: ADMIN_PHONE },
    update: {
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      phoneVerified: true,
    },
    create: {
      phone: ADMIN_PHONE,
      email: ADMIN_EMAIL,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      phoneVerified: true,
      emailVerified: !!ADMIN_EMAIL,
    },
  });

  console.log(`✔ Admin ensured: ${admin.phone} (role=${admin.role})`);
}

main()
  .catch((e) => {
    console.error('✖ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
