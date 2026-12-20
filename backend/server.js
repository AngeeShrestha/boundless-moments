import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import { adminAuth } from "./authMiddleware.js";

const app = express();
app.use(cors());
app.use(express.json());

/* -------------------- DATA FILES -------------------- */

if (!fs.existsSync("data")) fs.mkdirSync("data");

const contactsFile = path.join("data", "contacts.json");
if (!fs.existsSync(contactsFile)) fs.writeFileSync(contactsFile, "[]");

const galleryFile = path.join("data", "gallery.json");
if (!fs.existsSync(galleryFile)) fs.writeFileSync(galleryFile, "[]");

/* -------------------- UPLOAD SETUP -------------------- */

const uploadsDir = "uploads";
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// make uploaded files reachable at http://localhost:5000/uploads/<filename>
app.use("/uploads", express.static(uploadsDir));

// extension comes from the verified mimetype, not from the user's filename
const extByMime = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}${extByMime[file.mimetype]}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (extByMime[file.mimetype]) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG or WEBP images are allowed"));
    }
  },
});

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

// Get all gallery items
app.get("/api/gallery", (req, res) => {
  const items = JSON.parse(fs.readFileSync(galleryFile));
  res.json(items);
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

/* -------------------- ADMIN ROUTES -------------------- */

// Add a gallery item (login required, then file upload)
app.post("/api/gallery", adminAuth, upload.single("image"), (req, res) => {
  const { title, imageUrl, category } = req.body;

  // uploaded file wins; pasting a URL still works as a fallback
  const finalImage = req.file ? `/uploads/${req.file.filename}` : imageUrl;

  if (!title || !finalImage) {
    // don't leave an orphan file behind if validation fails
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ message: "Title and image required" });
  }

  const newItem = {
    _id: Date.now().toString(),
    title,
    imageUrl: finalImage,
    category: category || "",
  };

  const items = JSON.parse(fs.readFileSync(galleryFile));
  items.push(newItem);
  fs.writeFileSync(galleryFile, JSON.stringify(items, null, 2));

  res.status(201).json(newItem);
});

// Delete a gallery item (and its uploaded image file)
app.delete("/api/gallery/:id", adminAuth, (req, res) => {
  const items = JSON.parse(fs.readFileSync(galleryFile));
  const removed = items.find(item => item._id === req.params.id);

  if (!removed) {
    return res.status(404).json({ message: "Item not found" });
  }

  const remaining = items.filter(item => item._id !== req.params.id);
  fs.writeFileSync(galleryFile, JSON.stringify(remaining, null, 2));

  if (removed.imageUrl?.startsWith("/uploads/")) {
    fs.unlink(path.join(uploadsDir, path.basename(removed.imageUrl)), () => {});
  }

  res.json({ message: "Item deleted" });
});

/* -------------------- ERROR HANDLER -------------------- */

// catches multer errors (wrong file type, file too big, etc.)
app.use((err, req, res, next) => {
  res.status(400).json({ message: err.message || "Something went wrong" });
});

/* -------------------- START -------------------- */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});