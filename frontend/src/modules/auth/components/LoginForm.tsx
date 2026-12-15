import { ShowMessage } from "../../../components/ShowMessage/ShowMessage";
import styles from "../styles/Auth.module.css";
import { useLoginForm } from "../hooks/useLoginForm";

export function LoginForm() {
  const { message, isSubmitting, handleLogin } = useLoginForm();

  return (
    <form
      onSubmit={handleLogin}
      className={styles.form}
    >
      <div>
        <input
          className={styles.formInput}
          type="email"
          name="login"
          id="login"
          placeholder="Ваша эл. почта"
          required
        />
      </div>
      <div>
        <input
          className={styles.formInput}
          type="password"
          name="password"
          id="password"
          placeholder="Ваш пароль"
          required
        />
      </div>
      <button className={styles.formSubmitButton} type="submit" disabled={isSubmitting}>Войти</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}