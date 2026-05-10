import { Link } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

import { FaHome } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { MdTv } from "react-icons/md";
import { FaDice } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <h2 className={styles.logo}>Rick & Morty</h2>

      <div className={styles.links}>
        <Link to="/dashboard">
          <FaHome /> Dashboard
        </Link>

        <Link to="/personajes">
          <FaUsers /> Personajes
        </Link>

        <Link to="/episodios">
          <MdTv /> Episodios
        </Link>
        <Link to="/random">
        <FaDice /> Random
        </Link>
        <Link to="/filtros">Filtros</Link>
      </div>
    </nav>
  );
};

export default Navbar;