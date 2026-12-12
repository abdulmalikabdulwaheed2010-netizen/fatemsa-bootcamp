// FILE: src/components/LessonCard.jsx | SESSION 7
// TEACHES: PROPS + useState + EVENTS (onClick, onChange, onSubmit, onMouseEnter, onMouseLeave).
import { useState } from "react";

function LessonCard({ number, title, session, summary }) {
  // STATE 1: track whether the lesson is marked complete
  const [completed, setCompleted] = useState(false);
  // STATE 2: track how many likes this lesson has
  const [likes, setLikes] = useState(0);
  // STATE 3: toggle showing a note editor and store the note text
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");
  // STATE 4: track mouse hover state
  const [isHovered, setIsHovered] = useState(false);

  // EVENT HANDLER: toggle completion
  function handleToggleComplete() {
    setCompleted((prev) => !prev);
  }

  // EVENT HANDLER: increment likes
  function handleLike() {
    setLikes((prev) => prev + 1);
  }

  // EVENT HANDLER: controlled input change
  function handleNoteChange(e) {
    setNote(e.target.value);
  }

  // EVENT HANDLER: save note on form submit
  function handleSaveNote(e) {
    e.preventDefault();
    setSavedNote(note.trim());
    setShowNote(false);
  }

  return (
    <div
      className={`card lesson-card ${completed ? "lesson-completed" : ""} ${isHovered ? "lesson-hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="lesson-top">
        <span className="lesson-number">#{number}</span>
        {completed && <span className="lesson-status">Done</span>}
      </div>

      <h2>{title}</h2>
      <p className="muted">Session {session}</p>
      {/* Curly braces {} let us put JavaScript values inside JSX. */}
      <p>{summary}</p>

      {savedNote && (
        <p className="lesson-saved-note">
          <strong>Note:</strong> {savedNote}
        </p>
      )}

      <div className="lesson-actions">
        <button
          type="button"
          className={completed ? "btn-done" : ""}
          onClick={handleToggleComplete}
        >
          {completed ? "Completed ✓" : "Mark Complete"}
        </button>

        <button type="button" className="btn-secondary" onClick={handleLike}>
          👍 {likes}
        </button>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => setShowNote((prev) => !prev)}
        >
          {showNote ? "Close" : savedNote ? "Edit Note" : "Add Note"}
        </button>
      </div>

      {showNote && (
        <form className="lesson-note-form" onSubmit={handleSaveNote}>
          <input
            type="text"
            value={note}
            onChange={handleNoteChange}
            placeholder="Write a quick study note..."
          />
          <button type="submit">Save</button>
        </form>
      )}
    </div>
  );
}

export default LessonCard;
