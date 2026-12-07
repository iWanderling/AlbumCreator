import { useState, useEffect } from "react"
import { editProfileApi } from "@/pages/profile/api/profileApi";
import styles from "@/pages/profile/styles/Profile.module.css";
import { ShowMessage, createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";
import type { UserSettings } from "@/pages/profile/types";

function useProfile(user: UserSettings) {
  const [profile, setProfile] = useState<UserSettings>();
  const [message, setMessage] = useState<MessageType | null>();

  useEffect(() => {
    if (user) setProfile(user);
  }, [user]);

  const changeProfile = async (formData: FormData) => {
    const email = formData.get("email");
    const name = formData.get("name");
    const surname = formData.get("surname");

    if (typeof email === "string" && typeof name === "string" && typeof surname === "string") {
      const payload = { email, name, surname };
      const res = await editProfileApi.changeProfile(payload);
      if (res.ok) {
        setProfile(payload);
        setMessage(createMessage("Данные изменены!"));
      }
      else setMessage(createMessage("Что-то пошло не так!"));
    }
  }

  return { profile, message, changeProfile };
}

export function ChangeProfileForm({ user }: { user: UserSettings }) {
  const { profile, message, changeProfile } = useProfile(user);

  const handleSubmitChanges = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    changeProfile(formData);
  }

  return (profile &&
    <>
      <form className={styles.form} onSubmit={handleSubmitChanges} >
        <div className={styles.section}>
          <label className={styles.label}>Ваше имя и фамилия</label>
          <div className={styles.fullName}>
            <input className={styles.input} type="text" name="name" defaultValue={profile.name} placeholder="Имя" />
            <input className={styles.input} type="text" name="surname" defaultValue={profile.surname?.toString()} placeholder="Фамилия" />
          </div>
        </div>
        <div className={styles.section}>
          <label className={styles.label}>Ваш E-Mail</label>
          <input className={styles.fullName} type="email" name="email" defaultValue={profile.email} placeholder="E-mail" />
        </div>
        <button className={styles.submitButton} type="submit" >Сохранить изменения</button>
        {message && <ShowMessage msg={message} />}
      </form>
    </>
  )
}
