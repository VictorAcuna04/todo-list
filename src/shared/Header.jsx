import { useAuth } from "../contexts/AuthContext";
import Logoff from "./Logoff";
import Navigation from "./Navigation";
import styles from "./Header.module.css";

function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Todo List</h1>
        <Navigation />
        {isAuthenticated && <Logoff />}
      </div>
    </header>
  );
}

export default Header;
