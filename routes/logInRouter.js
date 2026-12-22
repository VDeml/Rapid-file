import { Router } from "express";
import passport from "passport";

const logInRouter = Router();

logInRouter.get("/", (req, res) => {
    res.render("log-in", {
        email: '',
        errors: [],
    })
})

logInRouter.post("/", 
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/log-in",
        failureMessage: true,
}))


export default logInRouter;