// FILE: src/pages/Home.jsx | SESSION 7
// TEACHES: reusing one component many times with .map(), why "key" is needed, and triggering Toast & Modal examples.
import LessonCard from "../components/LessonCard.jsx";

// A normal JavaScript array of objects. This is our data.
const lessons = [
  { id: 1, title: "How the web works", session: 1, summary: "Client, server, URL, domain." },
  { id: 2, title: "HTML and CSS", session: 2, summary: "Structure and style." },
  { id: 3, title: "JavaScript", session: 3, summary: "Make pages interactive." },
  { id: 4, title: "React", session: 7, summary: "Build with components." },
];

function Home({ onShowToast, onOpenModal }) {
  return (
    <main className="page">
      <h1>Home</h1>
      <p>One component, many cards. Add an object to the lessons array and watch a new card appear.</p>

      <section className="card demo-overlay-card">
        <h2>Toast & Modal Examples</h2>
        <p className="muted">Click a button to trigger a floating toast notification or open a modal dialog.</p>
        <div className="demo-actions">
          <button
            type="button"
            onClick={() => onShowToast?.("Hello! This is an info toast notification.", "info")}
          >
            Show Info Toast
          </button>
          <button
            type="button"
            className="btn-done"
            onClick={() => onShowToast?.("Saved! Your action completed successfully.", "success")}
          >
            Show Success Toast
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenModal?.()}
          >
            Open Modal
          </button>
        </div>
      </section>

      <div className="row">
        {/* .map() turns each lesson into a <LessonCard />. React needs a unique "key" to track each item in a list. */}
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} number={lesson.id} title={lesson.title} session={lesson.session} summary={lesson.summary} />
        ))}
      </div>
    </main>
  );
}

export default Home;
