import { prisma } from './lib/prisma.js';

async function insertUser(email, password) {
  const user = await prisma.user.create({
    data: {
      email: email,
      password: password
    }
  });
}

export { insertUser }