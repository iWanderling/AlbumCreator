import { useState, useEffect, useRef } from "react"
import { ShowMessage, createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import styles from "./Settings.module.css"
import { useNavigate } from "react-router-dom";
import { editProfileApi } from "../api/profileApi";

interface UserSettings {
  email: string,
  name: string,
  surname: string | null
};

function ChangeProfileForm({ user }: { user: UserSettings }) {
  const [email, setEmail] = useState<string>();
  const [name, setName] = useState<string>();
  const [surname, setSurname] = useState<string>();
  const [message, setMessage] = useState<MessageType | null>();

  useEffect(() => {
    if (user) {
      setEmail(user.email);
      setName(user.name);
      if (user.surname) setSurname(user.surname);
      else setSurname("");
    }
  }, [user]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const name = formData.get("name");
    const surname = formData.get("surname");

    if (typeof email === "string" && typeof name === "string" && typeof surname === "string") {
      const payload = { email, name, surname };
      const res = await editProfileApi.changeProfile(payload);

      if (res.ok) setMessage(createMessage("Данные изменены!"));
      else setMessage(createMessage("Что-то пошло не так!"));
    }
  }

  return (
    <>
      <form className={styles.formData} onSubmit={handleSubmit} >
        <div className={styles.formBlock}>
          <label className={styles.formLabel}>Ваше имя и фамилия</label>
          <div className={styles.formFullName}>
            <input className={styles.formDataInput} type="text" name="name" defaultValue={name} placeholder="Имя" />
            <input className={styles.formDataInput} type="text" name="surname" defaultValue={surname} placeholder="Фамилия" />
          </div>
        </div>
        <div className={styles.formBlock}>
          <label className={styles.formLabel}>Ваш E-Mail</label>
          <input className={styles.formDataInput} type="email" name="email" defaultValue={email} placeholder="E-mail" />
        </div>
        <button className={styles.submitButton} type="submit" >Сохранить изменения</button>
        {message && <ShowMessage msg={message} />}
      </form>
    </>
  )
}

function ChangePasswordForm() {
  const [message, setMessage] = useState<MessageType | null>();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const previous = formData.get("previous")
    const changed = formData.get("new")
    const submit = formData.get("submit-new")

    if (typeof previous === "string" && typeof changed === "string" && typeof submit === "string") {
      const payload = { previous, new: changed, submit };
      const res = await editProfileApi.changePassword(payload);

      if (res.ok) setMessage(createMessage("Пароль изменён!"));
      else setMessage(createMessage("Не удалось изменить пароль!"));
    }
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
        <button className={styles.submitButton}>Сохранить изменения</button>
        {message && <ShowMessage msg={message} />}
      </form>
    </>
  )
}

export default function Settings() {

  const navigate = useNavigate();
  const [activeSettings, setActiveSettings] = useState<boolean>(true);
  const [user, setUser] = useState<UserSettings | null>();

  const handleLogout = async () => {
    const res = await editProfileApi.logout();
    if (res.ok) {
      setUser(null);
      navigate("/login", { replace: true });
    }
  }

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await editProfileApi.getProfile();
      const data = await res.json();
      if (res.ok && data) setUser(data);
    }
    downloadProfile();
  }, []);

  return (user &&
    <>
      <main className={styles.mainBlock}>
        <div className={styles.settingsBlock}>
          <Avatar />
          <button onClick={() => handleLogout()}>X</button>
          <ul className={styles.navBlock}>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(true)}>Личные данные</a></li>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(false)}>Сменить пароль</a></li>
          </ul>
          {!activeSettings && <ChangePasswordForm />}
          {activeSettings && <ChangeProfileForm user={user} />}
        </div>
      </main>
    </>
  )
}
