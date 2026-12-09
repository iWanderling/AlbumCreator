import styles from "../styles/Auth.module.css";
import { Link } from "react-router-dom";

export function AuthHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerLogo}>Album Creator</div>
      <div className={styles.headerBackToMain}>
        <Link className={styles.headerHomeLink} to="/">
          На главную
        </Link>
      </div>
    </header >
  )
}