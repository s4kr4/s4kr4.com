import React from "react";
import { Link } from "@tanstack/react-router";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <img
        src="/images/icon-white-250.png"
        alt="s4kr4 logo"
        width={80}
        height={80}
      />
      <h1 className={styles.title}>s4kr4</h1>
      <nav className={styles.nav}>
        <Link to="/" className={styles.navLink}>
          Home
        </Link>
        <span className={styles.separator}>|</span>
        <Link to="/about" className={styles.navLink}>
          About
        </Link>
        <span className={styles.separator}>|</span>
        <Link to="/skills" className={styles.navLink}>
          Skills
        </Link>
        <span className={styles.separator}>|</span>
        <Link to="/works" className={styles.navLink}>
          Works
        </Link>
      </nav>
    </header>
  );
}

export default Header;
