import express from "express";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Notes Array
let notes = [
  {
    id: 1,
    title: "Learn Express",
    content: "Practice CRUD APIs",
    createdAt: "2026-05-12",
  },
];

// ==========================
// GET ALL NOTES
// ==========================
app.get("/notes", (req, res) => {
  res.json(notes);
});

// ==========================
// GET SINGLE NOTE
// ==========================
app.get("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.json(note);
});

// ==========================
// CREATE NOTE
// ==========================
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // Validation
  if (!title || !content) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content,
    createdAt: new Date().toISOString().split("T")[0],
  };

  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
});

// ==========================
// UPDATE NOTE
// ==========================
app.put("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const { title, content } = req.body;

  const noteIndex = notes.findIndex((item) => item.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title: title || notes[noteIndex].title,
    content: content || notes[noteIndex].content,
  };

  res.json({
    message: "Note updated successfully",
    note: notes[noteIndex],
  });
});

// ==========================
// DELETE NOTE
// ==========================
app.delete("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const noteIndex = notes.findIndex((item) => item.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes.splice(noteIndex, 1);

  res.json({
    message: "Note deleted successfully",
  });
});

// ==========================
// SERVER
// ==========================
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});