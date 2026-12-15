import layout from "../shared/page.module.css";

function AboutPage() {
  return (
    <div className={layout.page}>
      <section className={layout.card}>
        <h2>About</h2>
        <p>
          A todo list app for creating, editing, completing, sorting,
          searching, and filtering tasks.
        </p>
      </section>
      <section className={layout.card}>
        <h3>Features</h3>
        <ul className={layout.list}>
          <li>Add, edit, and complete todos</li>
          <li>Sort and search todos</li>
          <li>Filter by status with shareable URLs</li>
          <li>Protected pages with login and logout</li>
        </ul>
      </section>
      <section className={layout.card}>
        <h3>Technologies</h3>
        <ul className={layout.list}>
          <li>React</li>
          <li>React Router</li>
          <li>Vite</li>
          <li>CSS Modules</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
