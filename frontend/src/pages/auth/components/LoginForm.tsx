import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi } from "../api/authApi";
import { type MessageType, createMessage, ShowMessage } from "../../../components/ShowMessage/ShowMessage";
import styles from "../styles/Auth.module.css";

export function LoginForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState<MessageType | null>();

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const login = formData.get("login");
    const password = formData.get("password");

    if (typeof login === "string" && typeof password === "string") {
      const payload = { login, password };
      const res = await authApi.login(payload);

      if (res.ok) navigate("/profile", { replace: true });
      else setMessage(createMessage("Неверный логин или пароль!"));
    }
  }

  return (
    <form onSubmit={handleLogin} className={styles.form}>
      <div><input className={styles.formInput} type="email" name="login" id="login" placeholder="Ваша эл. почта" required /></div>
      <div><input className={styles.formInput} type="password" name="password" id="password" placeholder="Ваш пароль" required /></div>
      <button className={styles.formSubmitButton}>Войти</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}