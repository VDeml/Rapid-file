import { prisma } from './lib/prisma.js';

async function insertUser(email, password) {
  const user = await prisma.user.create({
    data: {
      email: email,
      password: password
    }
  });
}

async function insertFolder(userId, folderName, parentFolderId, ) {
  const folder = await prisma.folder.create({
    data: {
      name: folderName,
      userId: userId,
      parentFolderId: parentFolderId
    }
  });
}

async function insertFile(url, originalName, storedName, size, mimeType, userId, folderId) {
  const file = await prisma.file.create({
    data: {
      url: url,
      originalName: originalName,
      storedName: storedName,
      size: size,
      mimeType: mimeType,
      userId: userId,
      folderId: folderId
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

async function searchFileById(id) {
  const file = await prisma.file.findUnique({
    where: {
      id: Number(id)
    }
  });
  return file
}

async function getAllFolders(userId, parentFolderId) {
  const allFoldersOfThisUser = await prisma.folder.findMany({
    where: {
      userId: userId
    }
  })
  // 
  const folders = await prisma.folder.findMany({
    where: {
      userId: userId,
      parentFolderId: parentFolderId,
    }
  })
  // get the parent folder of this folder if exists, to be able to go one level up
  const superiorFolder = parentFolderId !== null 
    ? await prisma.folder.findFirst({
      where: {
        id: parentFolderId
      }
    }) : null;
  
  return { allFoldersOfThisUser, folders, superiorFolder }
}

async function getAllFiles(userId, folderId = null) {
  // all files of this user, regardless of where they lie in the folder tree
  const allFilesOfThisUser = await prisma.file.findMany({
    where: {
      userId: userId
    }
  })
  // files where I care about the folderId
  const files = await prisma.file.findMany({
    where: {
      userId: userId,
      folderId: folderId
    }
  });
  return { allFilesOfThisUser, files }
}


async function deleteFolder(folderId) {
  const folders = await prisma.folder.delete({
    where: {
      id: Number(folderId)
    }
  })
}

async function deleteFile(fileId) {
  const file = await prisma.file.delete({
    where: {
      id: Number(fileId)
    }
  })
}

async function renameFolder(folderId, newName) {
  await prisma.folder.update({
    where: {
      id: Number(folderId)
    },
    data: {
      name: newName
    }
  })
}

export { insertUser, insertFile, insertFolder, 
   searchUserByEmail, searchUserById, searchFileById,
   getAllFolders, getAllFiles, 
   deleteFolder, deleteFile, renameFolder,
   }