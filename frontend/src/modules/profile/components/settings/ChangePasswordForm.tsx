import { useChangePasswordForm } from "@/modules/profile/hooks/useChangePasswordForm";
import styles from "@/pages/profile/styles/ProfileSettings.module.css";
import { ShowMessage } from "@/components/ShowMessage/ShowMessage";

export function ChangePasswordForm() {
  const { message, handleSubmit } = useChangePasswordForm();

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <div className={styles.section}>
        <label className={styles.label}>Ваш старый пароль</label>
        <input className={styles.input}
          type="password"
          name="previous"
        />
      </div>
      <div className={styles.section}>
        <label className={styles.label}>Ваш новый пароль</label>
        <input
          className={styles.input}
          type="password"
          name="new"
        />
      </div>
      <div className={styles.section}>
        <label className={styles.label}>Повторите новый пароль</label>
        <input
          className={styles.input}
          type="password"
          name="submit-new" />
      </div>
      <button className={styles.submitPasswordButton} type="submit">Сохранить изменения</button>
      {message && <ShowMessage msg={message} />}
    </form>
  )
}