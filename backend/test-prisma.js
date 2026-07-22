require('dotenv').config();

const { PrismaClient } = require('@prisma/client');

console.log('DATABASE_URL =', process.env.DATABASE_URL);

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  console.log('✅ Connected');

  const users = await prisma.users.findMany();
  console.log(users);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });