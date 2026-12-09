import { Link } from "react-router-dom";
import styles from "../styles/Auth.module.css";
import type { AuthMode } from "../types";

const HEADER_CONTENT = {
  login: {
    heading: "Войти",
    text: "Нет аккаунта?",
    linkText: "Зарегистрируйтесь",
    to: "/register"
  },
  register: {
    heading: "Регистрация",
    text: "Уже есть аккаунт?",
    linkText: "Войти",
    to: "/login"
  },
} as const;

export function FormHeader({ authMode }: { authMode: AuthMode }) {
  const payload = HEADER_CONTENT[authMode];
  return (
    <>
      <div className={styles.formTitle}>{payload.heading}</div>
      <div className={styles.formChangeMode}>
        <span>{payload.text}{" "}
          <Link className={styles.formChangeModeLink} to={payload.to}>{payload.linkText}</Link>
        </span>
      </div>
    </>
  )
}