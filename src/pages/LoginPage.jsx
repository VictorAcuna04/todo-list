import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import buttons from "../shared/buttons.module.css";
import forms from "../shared/forms.module.css";
import layout from "../shared/page.module.css";
import messages from "../shared/messages.module.css";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const from = location.state?.from?.pathname || "/todos";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoggingOn(true);
    setAuthError("");
    const result = await login(email.trim(), password);
    if (!result.success) {
      setAuthError(result.error);
      setIsLoggingOn(false);
    }
  }

  return (
    <div className={layout.page}>
      <form onSubmit={handleSubmit} className={`${layout.card} ${styles.form}`}>
        <h2>Log in</h2>
        {authError && (
          <div role="alert" className={messages.error}>
            <p className={messages.errorText}>{authError}</p>
          </div>
        )}
        <div className={forms.field}>
          <label htmlFor="email" className={forms.label}>
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            maxLength={254}
            required
            className={forms.input}
          />
        </div>
        <div className={forms.field}>
          <label htmlFor="password" className={forms.label}>
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            maxLength={128}
            required
            className={forms.input}
          />
        </div>
        <button
          type="submit"
          disabled={isLoggingOn}
          className={`${buttons.button} ${buttons.primary}`}
        >
          {isLoggingOn ? "Logging in..." : "Log On"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
