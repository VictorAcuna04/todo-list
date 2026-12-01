import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function Logoff() {
  const { logout } = useAuth();
  const [logoffError, setLogoffError] = useState("");

  async function handleLogoff() {
    const result = await logout();
    // Logout clears auth state regardless; this component usually unmounts,
    // but surface the error if it is still rendered.
    if (!result.success) {
      setLogoffError(result.error);
    }
  }

  return (
    <>
      {logoffError && <p>{logoffError}</p>}
      <button type="button" onClick={handleLogoff}>
        Log Off
      </button>
    </>
  );
}

export default Logoff;
