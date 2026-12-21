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

// saved portfolio text, e.g. { "wedding": { "title": "...", "description": "..." } }
const portfolioFile = path.join("data", "portfolio.json");
if (!fs.existsSync(portfolioFile)) fs.writeFileSync(portfolioFile, "{}");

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

// delete an uploaded image file (ignores external URLs and sample images)
function removeUploadedFile(imageUrl) {
  if (imageUrl?.startsWith("/uploads/")) {
    fs.unlink(path.join(uploadsDir, path.basename(imageUrl)), () => {});
  }
}

/* -------------------- PUBLIC ROUTES -------------------- */

// Contact form submission
app.post("/api/contact", (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim();
  const message = String(req.body.message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email address" });
  }
  if (name.length > 100 || email.length > 200 || message.length > 2000) {
    return res.status(400).json({ message: "Message is too long" });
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

// Saved portfolio titles and descriptions (the site falls back to its defaults for the rest)
app.get("/api/portfolio", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(portfolioFile)));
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

/* -------------------- ADMIN: GALLERY -------------------- */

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

// Edit a gallery item: change title/tags, and optionally replace the photo
app.put("/api/gallery/:id", adminAuth, upload.single("image"), (req, res) => {
  const items = JSON.parse(fs.readFileSync(galleryFile));
  const item = items.find(i => i._id === req.params.id);

  if (!item) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(404).json({ message: "Item not found" });
  }

  const { title, category } = req.body;

  if (title !== undefined && !title.trim()) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).json({ message: "Title cannot be empty" });
  }

  if (title !== undefined) item.title = title.trim();
  if (category !== undefined) item.category = category;

  if (req.file) {
    removeUploadedFile(item.imageUrl); // delete the old photo from disk
    item.imageUrl = `/uploads/${req.file.filename}`;
  }

  fs.writeFileSync(galleryFile, JSON.stringify(items, null, 2));
  res.json(item);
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
  removeUploadedFile(removed.imageUrl);

  res.json({ message: "Item deleted" });
});

/* -------------------- ADMIN: PORTFOLIO TEXT -------------------- */

// Save the title and description of one portfolio project
app.put("/api/portfolio/:key", adminAuth, (req, res) => {
  const key = req.params.key;
  if (!/^[a-z0-9-]{1,40}$/.test(key)) {
    return res.status(400).json({ message: "Invalid project key" });
  }

  const title = String(req.body.title ?? "").trim();
  const description = String(req.body.description ?? "").trim();

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }
  if (title.length > 80 || description.length > 400) {
    return res.status(400).json({ message: "Text is too long" });
  }

  const data = JSON.parse(fs.readFileSync(portfolioFile));
  if (!(key in data) && Object.keys(data).length >= 50) {
    return res.status(400).json({ message: "Too many portfolio entries" });
  }

  data[key] = { title, description };
  fs.writeFileSync(portfolioFile, JSON.stringify(data, null, 2));
  res.json(data[key]);
});

// Reset one portfolio project back to its default text
app.delete("/api/portfolio/:key", adminAuth, (req, res) => {
  const data = JSON.parse(fs.readFileSync(portfolioFile));
  delete data[req.params.key];
  fs.writeFileSync(portfolioFile, JSON.stringify(data, null, 2));
  res.json({ message: "Reset to default" });
});

/* -------------------- ADMIN: MESSAGES INBOX -------------------- */

// Read all contact messages (newest first)
app.get("/api/contact", adminAuth, (req, res) => {
  const messages = JSON.parse(fs.readFileSync(contactsFile));
  res.json(messages.reverse());
});

// Delete one contact message
app.delete("/api/contact/:id", adminAuth, (req, res) => {
  const messages = JSON.parse(fs.readFileSync(contactsFile));
  const remaining = messages.filter(m => String(m.id) !== req.params.id);

  if (remaining.length === messages.length) {
    return res.status(404).json({ message: "Message not found" });
  }

  fs.writeFileSync(contactsFile, JSON.stringify(remaining, null, 2));
  res.json({ message: "Message deleted" });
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
