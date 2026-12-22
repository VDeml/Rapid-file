import bcrypt from "bcryptjs";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local"
import { searchUserByEmail, searchUserById } from "../queries.js";

passport.use(
  new LocalStrategy(
    // because passport expects the fields 'usernam' and 'password' we have to specifically tell it to expect email
    { usernameField: "email" },
    async (email, password, done) => {
    try {
      const user = await searchUserByEmail(email);
      if (!user) {
        return done(null, false, { message: "Incorrect e-mail" });
      }
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch(err) {
        return done(err);
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user= await searchUserById(id);
    done(null, user);
  } catch(err) {
    done(err);
  }
});

