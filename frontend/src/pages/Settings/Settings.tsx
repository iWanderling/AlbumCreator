import { useState, useEffect, useRef } from "react"
import styles from "./Settings.module.css"

interface UserSettings {
  email: string,
  name: string,
  surname: string | null
};

function ShowMessage({ messageText }: { messageText: string }) {
  const [message, setMessage] = useState<string>();
  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const showMessageStatus = async () => {
      setMessage(messageText);
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
      messageTimerRef.current = setTimeout(() => setMessage(""), 2000);
    };

    showMessageStatus();
  }, []);

  return (
    message && <div className={styles.message}>{message}</div>
  );
}

function PersonalData({ user }: { user: UserSettings }) {
  const [email, setEmail] = useState<string>();
  const [name, setName] = useState<string>();
  const [surname, setSurname] = useState<string>();
  const [message, setMessage] = useState<string>("");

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

    const payload = {
      email: formData.get("email"),
      name: formData.get("name"),
      surname: formData.get("surname")
    };

    const res = await fetch("/api/settings/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data) setMessage("Данные изменены!");
    else setMessage("Что-то пошло не так!")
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
        <ShowMessage messageText={message} />
      </form>
    </>
  )
}

function ChangePassword() {

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const payload = {
      previous: formData.get("previous"),
      new: formData.get("new"),
      submit: formData.get("submit-new")
    };

    const res = await fetch("/api/settings/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload)
    });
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
      </form>
    </>
  )
}

// function Avatar() {

//   const [image, setImage] = useState<string>();
//   const inputfRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     const downloadAvatar = async () => {
//       const currentUserEmail = await get("current_user");
//       if (currentUserEmail) {
//         const currentUser = await get(currentUserEmail);
//         const userAvatar = currentUser.avatar;
//         if (userAvatar) setImage(URL.createObjectURL(currentUser.avatar));
//       }
//     }
//     downloadAvatar();
//   }, []);

//   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = Array.from(e.target.files || [])[0];
//     if (!file) return;
//     const currentUserEmail = await get("current_user");
//     if (currentUserEmail) {
//       const currentUser = await get(currentUserEmail);
//       set(currentUserEmail, {
//         ...currentUser,
//         avatar: file
//       })
//     }
//     const fileURL = URL.createObjectURL(file);
//     setImage(fileURL);
//   }

//   return (
//     <>
//       <form className={styles.avatarBlock} onSubmit={(e) => e.preventDefault()}>
//         <img className={styles.avatar} src={image} />
//         <input
//           ref={inputfRef}
//           onChange={handleFileChange}
//           type="file"
//           accept="image/*"
//           multiple
//           hidden />
//         <button className={styles.avatarButton} onClick={() => { inputfRef.current?.click() }}>Загрузить фото</button>
//       </form>
//     </>
//   )
// }

export default function Settings() {

  const [activeSettings, setActiveSettings] = useState<boolean>(true);
  const [user, setUser] = useState<UserSettings>();

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await fetch("/api/profile", {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if (!res.ok) return;
      const data = await res.json();
      if (data) setUser(data);
    }

    downloadProfile();
  }, []);

  return (user &&
    <>
      <main className={styles.mainBlock}>
        <div className={styles.settingsBlock}>
          {/* <Avatar /> */}
          <ul className={styles.navBlock}>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(true)}>Личные данные</a></li>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(false)}>Сменить пароль</a></li>
          </ul>
          {!activeSettings && <ChangePassword />}
          {activeSettings && <PersonalData user={user} />}
        </div>
      </main>
    </>
  )
}
