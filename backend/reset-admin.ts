import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function resetAdmin() {
  const username = 'admin';
  const newPassword = 'adminpassword123';
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  const existingUser = await prisma.users.findUnique({
    where: { username }
  });

  if (existingUser) {
    await prisma.users.update({
      where: { username },
      data: { password_hash: hashedPassword }
    });
    console.log(`Password for '${username}' has been reset to '${newPassword}'`);
  } else {
    await prisma.users.create({
      data: {
        username: username,
        password_hash: hashedPassword,
        name: 'Administrator',
        role: 'admin',
      },
    });
    console.log(`New admin account created: username '${username}', password '${newPassword}'`);
  }
}

resetAdmin()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
