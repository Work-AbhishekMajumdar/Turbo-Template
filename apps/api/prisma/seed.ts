import { PrismaClient, UserRole, UserSource } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

async function main() {
  console.log('Seed started...');

  // Create Admin User
  const adminPassword = await hashPassword('Admin@123');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@starter.com' },
    update: {
      password: adminPassword,
    },
    create: {
      email: 'admin@starter.com',
      name: 'Super Admin',
      phone: '1234567890',
      password: adminPassword,
      role: UserRole.ADMIN,
      isVerified: true,
      source: UserSource.WEBSITE,
    },
  });
  console.log(`Admin user created/found: ${admin.email}`);

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
