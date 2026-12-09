import styles from "../styles/MainHeader.module.css";
import { useNavigate } from "react-router-dom";

export function MainHeader() {

  const navigate = useNavigate();

  return (
    <header>
      <div className={styles.content}>
        <div className={styles.brand}>
          Album Creator
        </div>
        <nav className={styles.nav}>
          <ul className={styles.menu}>
            <li className={styles.item}><a className={styles.link}>Главная</a></li>
            <li className={styles.item}><a className={styles.link}>Шаблоны</a></li>
            <li className={styles.item}><a className={styles.link}>Тарифы</a></li>
          </ul>
        </nav>
        <div>
          <button className={styles.loginButton} onClick={() => navigate("login")}>Войти</button>
        </div>
      </div>
    </header>
  )
}