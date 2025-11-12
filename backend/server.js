// server.js
// Backend main file

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/notesDB")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// Note Schema
const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
});

const Note = mongoose.model("Note", noteSchema);

// ----------------------
// 🧾 API Routes
// ----------------------

// 1️⃣ Add Note
app.post("/add", async (req, res) => {
  const note = new Note({
    title: req.body.title,
    content: req.body.content,
  });
  await note.save();
  res.json({ message: "Note Added Successfully!" });
});

// 2️⃣ Get All Notes
app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// 3️⃣ Delete Note
app.delete("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note Deleted Successfully!" });
});

// ----------------------

// Server Run
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
