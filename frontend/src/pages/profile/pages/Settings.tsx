import { useProfile } from "../hooks/useProfile";
import { AvatarUpload } from "../components/settings/AvatarUpload";
import { ChangeProfileForm } from "../components/settings/ChangeProfileForm";
import { ChangePasswordForm } from "../components/settings/ChangePasswordForm";
import styles from "@/pages/profile/styles/Profile.module.css";

export function Settings() {
  const { user, activeSettings, setActiveSettings, handleLogout } = useProfile();

  return (user &&
    <main className={styles.mainBlock}>
      <div className={styles.settingsBlock}>
        <AvatarUpload />
        <button onClick={() => handleLogout()}>X</button>
        <ul className={styles.navBlock}>
          <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(true)}>Личные данные</a></li>
          <li className={styles.navItem}><a className={styles.navLink} onClick={() => setActiveSettings(false)}>Сменить пароль</a></li>
        </ul>
        {!activeSettings && <ChangePasswordForm />}
        {activeSettings && <ChangeProfileForm user={user} />}
      </div>
    </main>
  )
}
