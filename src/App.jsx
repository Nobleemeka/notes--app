
import { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "notes-app-notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");

 
  useEffect(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (error) {
        console.error("Failed to parse notes from localStorage", error);
      }
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (e) => {
    e.preventDefault();

    const trimmed = noteText.trim();
    if (!trimmed) return;

    const newNote = {
      id: Date.now(),
      content: trimmed,
      createdAt: new Date().toISOString(),
    };


    setNotes((prevNotes) => [newNote, ...prevNotes]);
    setNoteText("");
  };

  const handleDeleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <div className="app">
      <div className="notes-card">
        <header className="notes-header">
          <h1>QuickNotes</h1>
          <p>Capture ideas before they disappear.</p>
        </header>

        <form className="note-form" onSubmit={handleAddNote}>
          <textarea
            placeholder="Type your note here..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={3}
          />
          <div className="note-form-footer">
            <span className="char-count">
              {noteText.length} {noteText.length === 1 ? "char" : "chars"}
            </span>
            <button type="submit" disabled={!noteText.trim()}>
              Add Note
            </button>
          </div>
        </form>

        <section className="notes-list">
          {notes.length === 0 ? (
            <p className="empty-state">No notes available.</p>
          ) : (
            notes.map((note) => (
              <article key={note.id} className="note-item">
                <p className="note-content">{note.content}</p>
                <div className="note-meta">
                  <small>
                    {new Date(note.createdAt).toLocaleString([], {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </small>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteNote(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
