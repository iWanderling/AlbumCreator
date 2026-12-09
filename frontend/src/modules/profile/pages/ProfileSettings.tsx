import { useProfileSettings } from "../hooks/useProfileSettings";
import { AvatarUpload } from "../components/settings/AvatarUpload";
import { ChangeProfileForm } from "../components/settings/ChangeProfileForm";
import { ChangePasswordForm } from "../components/settings/ChangePasswordForm";
import styles from "@/pages/profile/styles/Profile.module.css";

export function ProfileSettings() {
  const { user, activeSettings, setActiveSettings, handleLogout } = useProfileSettings();

  return (user &&
    <main className={styles.main}>
      <div className={styles.content}>
        <AvatarUpload />
        <button onClick={() => handleLogout()}>X</button>
        <ul className={styles.nav}>
          <li className={styles.item}><a className={styles.link} onClick={() => setActiveSettings(true)}>Личные данные</a></li>
          <li className={styles.item}><a className={styles.link} onClick={() => setActiveSettings(false)}>Сменить пароль</a></li>
        </ul>
        {!activeSettings && <ChangePasswordForm />}
        {activeSettings && <ChangeProfileForm user={user} />}
      </div>
    </main>
  )
}
