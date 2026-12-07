import { useState } from "react"
import { editProfileApi } from "@/pages/profile/api/profileApi";
import styles from "@/pages/profile/styles/Profile.module.css";
import { ShowMessage, createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";

function useChangePassword() {
  const [message, setMessage] = useState<MessageType | null>();

  const changePassword = async (formData: FormData) => {
    const previous = formData.get("previous");
    const changed = formData.get("new");
    const submit = formData.get("submit-new");

    if (typeof previous === "string" && typeof changed === "string" && typeof submit === "string") {
      const payload = { previous, new: changed, submit };
      const res = await editProfileApi.changePassword(payload);

      if (res.ok) setMessage(createMessage("Пароль изменён!"));
      else setMessage(createMessage("Не удалось изменить пароль!"));
    }
  }

  return { message, changePassword };
}

export function ChangePasswordForm() {
  const { message, changePassword } = useChangePassword();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    changePassword(formData);
  };

  return (
    <>
      <form className={styles.formData} onSubmit={handleSubmit} >
        <div className={styles.formBlock}>
          <label className={styles.formLabel}>Ваш старый пароль</label>
          <input className={styles.formPasswordInput} type="password" name="previous" />
        </div>
        <div className={styles.formBlock}>
          <label className={styles.formLabel}>Ваш новый пароль</label>
          <input className={styles.formPasswordInput} type="password" name="new" />
        </div>
        <div className={styles.formBlock}>
          <label className={styles.formLabel}>Повторите новый пароль</label>
          <input className={styles.formPasswordInput} type="password" name="submit-new" />
        </div>
        <button className={styles.submitButton} type="submit">Сохранить изменения</button>
        {message && <ShowMessage msg={message} />}
      </form>
    </>
  )
}