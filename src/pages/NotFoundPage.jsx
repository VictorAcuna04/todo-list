import { Link } from "react-router";
import layout from "../shared/page.module.css";

function NotFoundPage() {
  return (
    <section className={layout.card}>
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <ul className={layout.list}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/todos">Todos</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </section>
  );
}

export default NotFoundPage;
