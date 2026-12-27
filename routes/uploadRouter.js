import { Router } from "express";
import multer from "multer";
import crypto from "crypto";
//import { signUpControllerGet, signUpControllerPost } from "../controllers/signUpController.js";
// for providing a path for file uploads
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// importing queries to work with database
import { insertFolder, insertFile, getAllFolders, getAllFiles, 
    deleteFolder, deleteFile, renameFolder } from "../queries.js"
import { rename } from "node:fs";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../saved_uploads"))
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err)
      cb(null, file.fieldname + '-' + raw.toString('hex') + path.extname(file.originalname))
    })
  }
})

const upload = multer({ storage: storage })

const uploadRouter = Router();

// view at path /upload
uploadRouter.get("/", async (req, res) => {
    const folderId = null
    const { folders } = await getAllFolders(req.user.id, folderId)
    const { files } = await getAllFiles(req.user.id, folderId)
    res.render("upload", {
        folders: folders,
        files: files,
        folderId: folderId,
        superiorFolder: null
    })
})


// view a specific folder 
uploadRouter.get("/folder/:folderId", async(req, res) => {
    const folderId = Number(req.params.folderId)
    const { folders, superiorFolder } = await getAllFolders(req.user.id, folderId)
    const { files } = await getAllFiles(req.user.id, folderId)
    res.render("upload", {
        folders: folders,
        files: files,
        folderId: folderId,
        superiorFolder: superiorFolder
    })
})
// uploading a file at the root
uploadRouter.post("/file", upload.single('fileUpload'), async (req, res) => {
    const parentFolderId = null;
    if(req.file && req.user.id) {
        await insertFile("defaultURL", req.file.originalname, req.file.filename, req.file.size, req.file.mimetype, req.user.id, parentFolderId)
    }
    res.redirect("/upload")
})

// uploading a file in a folder
uploadRouter.post("/file/:parentFolderId", upload.single('fileUpload'), async (req, res) => {
    const parentFolderId = Number(req.params.parentFolderId)
    if(req.file && req.user.id) {
        await insertFile("defaultURL", req.file.originalname, req.file.filename, req.file.size, req.file.mimetype, req.user.id, parentFolderId)
    }
    res.redirect("/upload")
})

// creating a root folder
uploadRouter.post("/folder", async (req, res) => {
    const parentFolderId = null;
    const folderName = req.body.folderUpload
    const { id } = req.user
    await insertFolder(id, folderName, parentFolderId)
    res.redirect("/upload")
})

// creating a folder that has a parent folder
uploadRouter.post("/folder/:parentFolderId", async (req, res) => {
    const parentFolderId = Number(req.params.parentFolderId)
    const folderName = req.body.folderUpload
    const { id } = req.user
    await insertFolder(id, folderName, parentFolderId)
    res.redirect("/upload")
})

// deleting a folder
uploadRouter.post("/delete-folder/:id", async (req, res) => {
    // make sure the folder id belongs to folders of the logged in user
    const { allFoldersOfThisUser } = await getAllFolders(req.user.id)
    if(allFoldersOfThisUser.some((folder) => folder.id === Number(req.params.id))) {
        await deleteFolder(req.params.id)
    }
    res.redirect("/upload")
})

// deleting a file
uploadRouter.post("/delete-file/:id", async (req, res) => {
    const { allFilesOfThisUser } = await getAllFiles(req.user.id)
    if(allFilesOfThisUser.some((file) => file.id === Number(req.params.id))) {
        await deleteFile(req.params.id)
    }
    res.redirect("/upload")
})

//renaming a folder, TODO: VALIDATE the new input
uploadRouter.post("/update-folder/:id", async (req, res) => {
    const { allFoldersOfThisUser } = await getAllFolders(req.user.id)
    if(allFoldersOfThisUser.some((folder) => folder.id === Number(req.params.id))) {
        await renameFolder(req.params.id, req.body.folderUpdate)
    }
    res.redirect("/upload")
})


export default uploadRouter