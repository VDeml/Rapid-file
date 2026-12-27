import path from "node:path";
import express from "express";
import session from "express-session";
import passport from "passport";
import { fileURLToPath } from "node:url";
import "dotenv/config"
// load prisma client
import { prisma } from './lib/prisma.js';
// import prismaSessionStore to store session in database instead of memory
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
// load passport configuration
import "./config/passportConfig.js";

// Routers
import indexRouter from "./routes/indexRouter.js";
import signUpRouter from "./routes/signUpRouter.js";
import logInRouter from "./routes/logInRouter.js"
import logOutRouter from "./routes/logOutRouter.js"
import uploadRouter from "./routes/uploadRouter.js"
import fileDetailRouter from "./routes/fileDetailRouter.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//global variables for ejs
app.locals.links = [
    { href: "/", text: "Home" },
    { href: "/sign-up", text: "Create a new accout" },
    { href: "/log-in", text: "Log in" },
    { href: "/upload", text: "Upload" },
];

app.use(
  session({
    cookie: {
     maxAge: 7 * 24 * 60 * 60 * 1000 // ms
    },
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(
      prisma,
      {
        checkPeriod: 2 * 60 * 1000,  //ms
        dbRecordIdIsSessionId: true,
        dbRecordIdFunction: undefined,
      }
    )
  })
);

app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

// give access to the user object in every view
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

// Routes
app.use("/", indexRouter);
app.use("/sign-up", signUpRouter);
app.use("/log-in", logInRouter);
app.use("/log-out", logOutRouter);
app.use("/upload", uploadRouter);
app.use("/file", fileDetailRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`app listening on ${PORT}!`);
});
