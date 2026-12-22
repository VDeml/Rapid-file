import { prisma } from './lib/prisma.js';

async function insertUser(email, password) {
  const user = await prisma.user.create({
    data: {
      email: email,
      password: password
    }
  });
}

async function searchUserByEmail(email) {
  const user = await prisma.user.findUnique({
    where: {
      email: email
    }
  })
  return user;
}

async function searchUserById(id) {
    const user = await prisma.user.findUnique({
    where: {
      id: id
    }
  })
  return user;
}

export { insertUser, searchUserByEmail, searchUserById }