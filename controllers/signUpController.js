import { body, validationResult, matchedData } from "express-validator"
import bcrypt from "bcryptjs"
import passport from "passport"
import { insertUser } from "../queries.js"

// custom error messages
const emailErr = "Provide e-mail in the form of 'name@provider.tld' "
const weakPassErr = "Password must contain at least 10 characters, one uppercase letter and one number."

const signUpControllerGet = (req, res) => {
    res.render("sign-up", {
        email: '',
        errors: []
    })
}

const validateUser = [
    body("email").trim().notEmpty().withMessage("Please fill out the e-mail field").isEmail().withMessage(emailErr),
    // TODO: look up email in database, if email already in use then...
    /*  body('email').custom(async value => {
        const existingUser = await Users.findUserByEmail(value);
        if (existingUser) {
        throw new Error('E-mail already in use');
        } */

    // check for STRONG password
    body("password").notEmpty(),
    // .isStrongPassword({minLength: 10, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 0})
    // .withMessage(weakPassErr),
    // confirm password matches in both
    body("confirmPassword").notEmpty().custom((value, {req}) => value === req.body.password).withMessage("Password and Confirm password must match!")

]

const signUpControllerPost = [
    validateUser,
    async (req, res, next) => {
        const errors = validationResult(req)
        if(!errors.isEmpty()) {
            return res.status(400).render("sign-up", {
                email: req.body.email,
                errors: errors.array()
            })
        }
    const { email, password } = matchedData(req);
    try {
        const hashedPassword = await bcrypt.hash(password, 10)
        await insertUser(email, hashedPassword)
    } catch(err) {
        return next(err)
    }
    res.redirect("/")
    }
];


export { signUpControllerGet, signUpControllerPost }