// App.js
// Personal Notes Manager Frontend

import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);

  // Notes लाना backend से
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
  };

  // Note Add करना
  const addNote = async () => {
    await axios.post("http://localhost:5000/add", { title, content });
    setTitle("");
    setContent("");
    fetchNotes();
  };

  // Note Delete करना
  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/delete/${id}`);
    fetchNotes();
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>📝 Personal Notes Manager</h1>

      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />
      <br />
      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ margin: "5px", padding: "8px", width: "250px", height: "80px" }}
      ></textarea>
      <br />
      <button onClick={addNote} style={{ padding: "8px 12px", cursor: "pointer" }}>
        Add Note
      </button>

      <h2>📋 Your Notes</h2>
      <div>
        {notes.map((note) => (
          <div
            key={note._id}
            style={{
              border: "1px solid gray",
              borderRadius: "8px",
              margin: "10px auto",
              width: "300px",
              padding: "10px",
            }}
          >
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => deleteNote(note._id)}>❌ Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
