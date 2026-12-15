import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import buttons from "./buttons.module.css";
import styles from "./Logoff.module.css";

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [logoffError, setLogoffError] = useState("");

  async function handleLogoff() {
    const result = await logout();
    if (result.success) {
      navigate("/login");
    } else {
      setLogoffError(result.error);
    }
  }

  return (
    <div className={styles.logoff}>
      {logoffError && (
        <p role="alert" className={styles.error}>
          {logoffError}
        </p>
      )}
      <button
        type="button"
        onClick={handleLogoff}
        className={`${buttons.button} ${buttons.secondary}`}
      >
        Log Off
      </button>
    </div>
  );
}

export default Logoff;
