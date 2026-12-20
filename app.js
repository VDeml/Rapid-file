import path from "node:path";
import express from "express";
import session from "express-session";
import passport from "passport";
import { fileURLToPath } from "node:url";
import "dotenv/config"

// Routers
import indexRouter from "./routes/indexRouter.js";
import signUpRouter from "./routes/signUpRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//global variables for ejs
app.locals.links = [
    { href: "/", text: "Home" },
    { href: "/sign-up", text: "Create a new accout" },
];

app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/", indexRouter);
app.use("/sign-up", signUpRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`app listening on ${PORT}!`);
});
