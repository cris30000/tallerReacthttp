import { Link } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <h2>Rick & Morty</h2>

      <div className={styles.links}>
        <Link to="/personajes">Personajes</Link>
        <Link to="/episodios">Episodios</Link>
      </div>
    </nav>
  );
};

export default Navbar;