import { ShowMessage } from "../../../components/ShowMessage/ShowMessage";
import styles from "../styles/Auth.module.css";
import { useRegisterForm } from "../hooks/useRegisterForm";

export function RegisterForm() {
  const { message, isSubmitting, handleRegister } = useRegisterForm();

  return (
    <form
      onSubmit={handleRegister}
      className={styles.form}
    >
      <div>
        <input
          className={styles.formInput}
          type="email"
          name="email"
          id="email"
          placeholder="Ваша эл. почта"
          required
        />
      </div>
      <div>
        <input
          className={styles.formInput}
          type="text"
          name="name"
          id="name"
          placeholder="Ваше имя"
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
      <button
        className={styles.formSubmitButton}
        type="submit"
        disabled={isSubmitting}
      >Регистрация
      </button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}