import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import passport from "../config/passport.js";
import User from "../models/User.js";

const router = express.Router();

// ✅ Helper: Generate JWT
const generateToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

// =======================
// 🔹 Register
// =======================
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      email,
      password: hashed,
    });
    await newUser.save();

    res.json({ message: "User registered successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// =======================
// 🔹 Login
// =======================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email and password are required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = user.password && (await bcrypt.compare(password, user.password));
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = generateToken(user);
    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        profilePic: user.profilePic || "",
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// =======================
// 🔹 Google OAuth
// =======================
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/signin`,
  }),
  (req, res) => {
    const token = generateToken(req.user);
    res.redirect(
      `${process.env.FRONTEND_URL}/auth/callback?token=${token}&username=${req.user.username}&email=${req.user.email}&id=${req.user._id}&profilePic=${req.user.profilePic || ""}`
    );
  }
);

// =======================
// 🔹 Facebook OAuth
// =======================
router.get(
  "/facebook",
  passport.authenticate("facebook", {
    scope: ["email"],
    session: false,
  })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/signin`,
  }),
  (req, res) => {
    const token = generateToken(req.user);
    res.redirect(
      `${process.env.FRONTEND_URL}/auth/callback?token=${token}&username=${req.user.username}&email=${req.user.email}&id=${req.user._id}&profilePic=${req.user.profilePic || ""}`
    );
  }
);

export default router;
