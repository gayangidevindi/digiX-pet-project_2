import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as FacebookStrategy } from "passport-facebook";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

// Serialize / Deserialize (needed for passport but we use JWT, so kept simple)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// =======================
// 🔹 Google Strategy
// =======================
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user exists with googleId
        let user = await User.findOne({ googleId: profile.id });

        // If not, check if an account with the same email exists
        if (!user && profile.emails?.length) {
          user = await User.findOne({ email: profile.emails[0].value });
          if (user) {
            user.googleId = profile.id; // link Google account
            await user.save();
          }
        }

        // If user still doesn't exist, create new
        if (!user) {
          user = await User.create({
            username: profile.displayName,
            email: profile.emails && profile.emails.length > 0 ? profile.emails[0].value : `${profile.id}@google.com`,
            googleId: profile.id,
            profilePic: profile.photos && profile.photos.length > 0 ? profile.photos[0].value : null,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// =======================
// 🔹 Facebook Strategy
// =======================
passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: "http://localhost:5000/api/auth/facebook/callback",
      profileFields: ["id", "emails", "name", "picture.type(large)"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user exists with facebookId
        let user = await User.findOne({ facebookId: profile.id });

        // If not, check if an account with the same email exists
        let email =
          profile.emails && profile.emails.length > 0
            ? profile.emails[0].value
            : `${profile.id}@facebook.com`;

        if (!user) {
          user = await User.findOne({ email });
          if (user) {
            user.facebookId = profile.id; // link Facebook account
            await user.save();
          }
        }

        // If user still doesn't exist, create new
        if (!user) {
          user = await User.create({
            username: `${profile.name.givenName || ""} ${profile.name.familyName || ""}`.trim(),
            email,
            facebookId: profile.id,
            profilePic:
              profile.photos && profile.photos.length > 0
                ? profile.photos[0].value
                : null,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

export default passport;
