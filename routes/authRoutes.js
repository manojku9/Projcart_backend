const router = require("express").Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");
const { register, login } = require("../controllers/authController");

// Local Auth
router.post("/register", register);
router.post("/login", login);

const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";

// Google
router.get("/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET);
    res.redirect(`${frontendUrl}/oauth-success?token=${token}`);
  }
);

// GitHub
router.get("/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

router.get("/github/callback",
  passport.authenticate("github", { session: false }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET);
    res.redirect(`${frontendUrl}/oauth-success?token=${token}`);
  }
);

module.exports = router;
