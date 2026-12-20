import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { adminAuth } from "./authMiddleware.js";
import "dotenv/config";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

// File storage for contact messages
const contactsFile = path.join("data", "contacts.json");

// Ensure file exists
if (!fs.existsSync("data")) fs.mkdirSync("data");
if (!fs.existsSync(contactsFile)) fs.writeFileSync(contactsFile, "[]");

/* -------------------- PUBLIC ROUTES -------------------- */

// Contact form submission
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    date: new Date().toISOString(),
  };

  const existing = JSON.parse(fs.readFileSync(contactsFile));
  existing.push(newMessage);
  fs.writeFileSync(contactsFile, JSON.stringify(existing, null, 2));

  res.status(201).json({ message: "Message stored successfully" });
});

/* -------------------- ADMIN ROUTES -------------------- */

// Example protected admin route
app.post("/api/admin/gallery", adminAuth, (req, res) => {
  res.json({ message: "Admin access granted. Item processed." });
});

/* -------------------- GALLERY ROUTES -------------------- */

const galleryFile = path.join("data", "gallery.json");
if (!fs.existsSync(galleryFile)) fs.writeFileSync(galleryFile, "[]");

// Public: get all gallery items
app.get("/api/gallery", (req, res) => {
  const items = JSON.parse(fs.readFileSync(galleryFile));
  res.json(items);
});

// Admin only: add a gallery item
app.post("/api/gallery", adminAuth, (req, res) => {
  const { title, imageUrl, category } = req.body;

  if (!title || !imageUrl) {
    return res.status(400).json({ message: "Title and image URL required" });
  }

  const newItem = {
    _id: Date.now().toString(),
    title,
    imageUrl,
    category: category || "",
  };

  const items = JSON.parse(fs.readFileSync(galleryFile));
  items.push(newItem);
  fs.writeFileSync(galleryFile, JSON.stringify(items, null, 2));

  res.status(201).json(newItem);
});

// Admin only: delete a gallery item
app.delete("/api/gallery/:id", adminAuth, (req, res) => {
  const items = JSON.parse(fs.readFileSync(galleryFile));
  const remaining = items.filter(item => item._id !== req.params.id);

  if (remaining.length === items.length) {
    return res.status(404).json({ message: "Item not found" });
  }

  fs.writeFileSync(galleryFile, JSON.stringify(remaining, null, 2));
  res.json({ message: "Item deleted" });
});

/* -------------------- LOGIN -------------------- */

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const validUser = username === process.env.ADMIN_USERNAME;
  const validPass = bcrypt.compareSync(password || "", process.env.ADMIN_PASSWORD_HASH);

  if (!validUser || !validPass) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = jwt.sign(
    { role: "admin", username },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.json({ token });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
