import { useNavigate } from "react-router-dom";
import { ShowMessage, createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import { useState } from "react";
import { authApi } from "../api/authApi";
import styles from "../styles/Auth.module.css"

export function RegisterForm() {
  const [message, setMessage] = useState<MessageType | null>();
  const navigate = useNavigate();

  async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    const name = formData.get("name");

    if (typeof email === "string" && typeof password === "string" && typeof name === "string") {
      const payload = { email, password, name }
      const res = await authApi.register(payload);

      if (res.ok) navigate("/login", { replace: true });
      else setMessage(createMessage("Что-то пошло не так!"));
    }
  }

  return (
    <form onSubmit={handleRegister} className={styles.form}>
      <div><input className={styles.formInput} type="email" name="email" id="email" placeholder="Ваша эл. почта" required /></div>
      <div><input className={styles.formInput} type="text" name="name" id="name" placeholder="Ваше имя" required /></div>
      <div><input className={styles.formInput} type="password" name="password" id="password" placeholder="Ваш пароль" required /></div>
      <button className={styles.formSubmitButton} type="submit">Регистрация</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}