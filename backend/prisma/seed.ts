import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.users.count();
  if (count === 0) {
    console.log('Seeding default admin user...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.users.create({
      data: {
        username: 'admin',
        password_hash: hashedPassword,
        name: 'Administrator',
        role: 'admin',
      },
    });
    console.log('✅ Default admin user created:', admin.username);
  } else {
    console.log('Users already exist, skipping seed.');
  }
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
