import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import layout from "../shared/page.module.css";
import messages from "../shared/messages.module.css";
import styles from "./ProfilePage.module.css";

function ProfilePage() {
  const { email, token } = useAuth();
  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/tasks", {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const todos = await response.json();
        const total = todos.tasks.length;
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch {
        setError("Could not load your statistics. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionPercentage =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  return (
    <div className={layout.page}>
      <h2>Profile</h2>
      <section className={layout.card}>
        <h3>Account</h3>
        <p>Email: {email}</p>
        <p>Status: Logged in</p>
      </section>
      <section className={layout.card}>
        <h3>Todo Statistics</h3>
        {loading && (
          <p role="status" className={messages.status}>
            Loading statistics...
          </p>
        )}
        {error && (
          <div role="alert" className={messages.error}>
            <p className={messages.errorText}>{error}</p>
          </div>
        )}
        {!loading && !error && (
          <dl className={styles.stats}>
            <div className={styles.stat}>
              <dt>Total</dt>
              <dd>{todoStats.total}</dd>
            </div>
            <div className={styles.stat}>
              <dt>Completed</dt>
              <dd>{todoStats.completed}</dd>
            </div>
            <div className={styles.stat}>
              <dt>Active</dt>
              <dd>{todoStats.active}</dd>
            </div>
            {todoStats.total > 0 && (
              <div className={styles.stat}>
                <dt>Completion</dt>
                <dd>{completionPercentage}%</dd>
              </div>
            )}
          </dl>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
