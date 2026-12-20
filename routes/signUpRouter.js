import { Router } from "express";
import { signUpControllerGet, signUpControllerPost } from "../controllers/signUpController.js";

const signUpRouter = Router();

signUpRouter.get("/", signUpControllerGet)
signUpRouter.post("/", signUpControllerPost)

export default signUpRouter