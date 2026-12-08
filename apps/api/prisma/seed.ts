import { PrismaClient, PlanInterval } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed Matrimony Plans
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
        photoAccess: 'PROTECTED' 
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
        horoscopeMatching: true
      },
    },
  });

  console.log('Seed complete: Free and Premium Matrimony plans created.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
