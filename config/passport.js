require("dotenv").config();

const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const User = require("../models/User");

const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${backendUrl}/api/auth/google/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      const avatarUrl = profile.photos && profile.photos.length > 0
        ? profile.photos[0].value
        : undefined;
      let user = await User.findOne({ googleId: profile.id });

      if (!user) {
        user = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
          avatarUrl
        });
      } else if (!user.avatarUrl && avatarUrl) {
        user.avatarUrl = avatarUrl;
        await user.save();
      }

      done(null, user);
    }
  )
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: `${backendUrl}/api/auth/github/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      const primaryEmail = profile.emails && profile.emails.length > 0
        ? profile.emails[0].value
        : undefined;
      const avatarUrl = profile.photos && profile.photos.length > 0
        ? profile.photos[0].value
        : undefined;
      let user = await User.findOne({ githubId: profile.id });

      if (!user) {
        user = await User.create({
          name: profile.username,
          email: primaryEmail,
          githubId: profile.id,
          avatarUrl
        });
      } else if ((!user.email && primaryEmail) || (!user.avatarUrl && avatarUrl)) {
        if (!user.email && primaryEmail) {
          user.email = primaryEmail;
        }
        if (!user.avatarUrl && avatarUrl) {
          user.avatarUrl = avatarUrl;
        }
        await user.save();
      }

      done(null, user);
    }
  )
);
