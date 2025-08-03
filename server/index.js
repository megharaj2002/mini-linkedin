
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  bio: String,
});

const postSchema = new mongoose.Schema({
  authorId: String,
  authorName: String,
  content: String,
  timestamp: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const JWT_SECRET = process.env.JWT_SECRET;

app.post("/auth/register", async (req, res) => {
  const { name, email, password, bio } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, email, password: hash, bio });
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: "Email already exists" });
  }
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ id: user._id }, JWT_SECRET);
  res.json({ token, user });
});

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.userId = data.id;
    next();
  } catch (e) {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.post("/posts", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId);
  const post = await Post.create({
    authorId: user._id,
    authorName: user.name,
    content: req.body.content,
  });
  res.json(post);
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find().sort({ timestamp: -1 });
  res.json(posts);
});

app.get("/profile/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  const posts = await Post.find({ authorId: user._id }).sort({ timestamp: -1 });
  res.json({ user, posts });
});

app.listen(5000, () => console.log("Server running on port 5000"));
