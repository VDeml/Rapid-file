import { Router } from "express";
import multer from "multer";
import crypto from "crypto";
//import { signUpControllerGet, signUpControllerPost } from "../controllers/signUpController.js";
// for providing a path for file uploads
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

uploadRouter.get("/", (req, res) => {
    res.render("upload")
})
uploadRouter.post("/", upload.single('fileUpload'), (req, res) => {
    console.log(req.file)
    res.redirect("/upload")
})

export default uploadRouter