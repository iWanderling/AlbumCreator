import styles from "./Login.module.css"
import { useNavigate } from "react-router-dom"
import { ShowMessage, createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import { useState, useEffect } from "react";

function Header() {
  const navigate = useNavigate();

  return (
    <header className={styles.loginHeader}>
      <div className={styles.logo}>Album Creator</div>
      <div className={styles.close}><a className={styles.closeLink} onClick={() => { navigate('/') }}>На главную</a></div>
    </header>
  )
}

function FormHeader() {
  const navigate = useNavigate();

  return (
    <>
      <div className={styles.title}>Войти</div>
      <div className={styles.register}>
        <span>Нет аккаунта? <a className={styles.registerLink} onClick={() => navigate("/register")}>Зарегистрируйтесь</a></span>
      </div>
    </>
  )
}

function LoginForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState<MessageType | null>();

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const payload = {
      login: formData.get("login"),
      password: formData.get("password")
    };

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });

    const status = res.status;
    const data = await res.json();
    if (status === 200 && data.passed) navigate("/profile");
    else if (status === 401 || !data.passed) {
      setMessage(createMessage("Неверный логин или пароль!"));
    }
  }

  return (
    <form onSubmit={handleLogin} className={styles.loginForm}>
      <div><input className={styles.formInputEmail} type="email" name="login" id="login" placeholder="Ваша эл. почта" required /></div>
      <div><input className={styles.formInputPassword} type="password" name="password" id="password" placeholder="Ваш пароль" required /></div>
      <button className={styles.loginButton}>Войти</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}

export default function Login() {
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
        <LoginForm />
      </main>
    </>
  )
}