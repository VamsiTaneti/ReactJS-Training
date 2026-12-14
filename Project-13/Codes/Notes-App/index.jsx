import React,{useState, useEffect} from 'react';
import './styles.css';
export default function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('my_notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [inputText, setInputText] = useState('');
  useEffect(() => {
    localStorage.setItem('my_notes', JSON.stringify(notes));
  }, [notes]);
  const handleAddNote = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return; 
    const newNote = {
      id: Date.now(),
      text: inputText,
      completed: false
    };
    setNotes([...notes, newNote]); 
    setInputText('');             
  };
  const toggleComplete = (id) => {
    const updatedNotes = notes.map((note) => {
      if (note.id === id) {
        return { ...note, completed: !note.completed };
      }
      return note;
    });
    setNotes(updatedNotes);
  };
  const handleDelete = (id) => {
    const remainingNotes = notes.filter((note) => note.id !== id);
    setNotes(remainingNotes);
  };

  return (
    <div className="app-container">
      <h2>My Notes & Tasks 📝</h2>
      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Write a note or task..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      {notes.length === 0 && (
        <p className="empty-msg">No notes yet. Add one above!</p>
      )}

      <ul className="note-list">
        {notes.map((note) => (
          <li key={note.id} className="note-item">
            <span
              onClick={() => toggleComplete(note.id)}
              className={note.completed ? 'completed-text' : ''}
            >
              {note.text}
            </span>
            <button
              className="delete-btn"
              onClick={() => handleDelete(note.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
