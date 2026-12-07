import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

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
    <>
      {logoffError && <p>{logoffError}</p>}
      <button type="button" onClick={handleLogoff}>
        Log Off
      </button>
    </>
  );
}

export default Logoff;
