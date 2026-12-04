import styles from "./Register.module.css"
import { useNavigate } from "react-router-dom";
import { ShowMessage, createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import { useEffect, useState } from "react";

function Header() {
  const navigate = useNavigate();

  return (
    <header className={styles.registerHeader}>
      <div className={styles.logo}>Album Creator</div>
      <div className={styles.close}><a className={styles.closeLink} onClick={() => { navigate('/') }}>На главную</a></div>
    </header>
  )
}

function FormHeader() {
  const navigate = useNavigate();

  return (
    <>
      <div className={styles.title}>Регистрация</div>
      <div className={styles.login}>
        <span>Уже есть аккаунт? <a className={styles.loginLink} onClick={() => navigate("/login")}>Войти</a></span>
      </div>
    </>
  )
}

function RegisterForm() {
  const [message, setMessage] = useState<MessageType | null>();
  const navigate = useNavigate();

  async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const payload = {
      email: formData.get("email"),
      password: formData.get("password"),
      name: formData.get("name")
    };

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (res.ok && data) navigate("/login");
    else setMessage(createMessage(data.message));
  }

  return (
    <form onSubmit={handleRegister} className={styles.registerForm}>
      <div><input
        className={styles.formInputEmail}
        type="email"
        name="email"
        id="email"
        placeholder="Ваша эл. почта"
        required />
      </div>
      <div><input
        className={styles.formInputEmail}
        type="text"
        name="name"
        id="name"
        placeholder="Ваше имя"
        required /></div>
      <div><input
        className={styles.formInputPassword}
        type="password"
        name="password"
        id="password"
        placeholder="Ваш пароль"
        required /></div>
      <button className={styles.registerButton} type="submit">Регистрация</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}

export default function Register() {
  const navigate = useNavigate();

  useEffect(() => {
    const redirectIfAuthorised = async () => {
      const res = await fetch("/api/auth", {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if (res.ok) navigate("/profile/settings");
    }
    redirectIfAuthorised()
  }, []);

  return (
    <>
      <Header />
      <main className={styles.mainBlock}>
        <FormHeader />
        <RegisterForm />
      </main>
    </>)
}