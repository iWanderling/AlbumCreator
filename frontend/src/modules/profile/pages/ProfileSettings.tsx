import { useProfileSettings } from "../hooks/useProfileSettings";
import { AvatarUpload } from "../components/settings/AvatarUpload";
import { ChangeProfileForm } from "../components/settings/ChangeProfileForm";
import { ChangePasswordForm } from "../components/settings/ChangePasswordForm";
import styles from "@/pages/profile/styles/Profile.module.css";
import { ShowMessage } from "@/components/ShowMessage/ShowMessage";

export function ProfileSettings() {
  const { message, isSubmitting, user, activeSettings, setActiveSettings, handleLogout } = useProfileSettings();

  return (
    <main className={styles.main}>
      {user && (
        <div className={styles.content}>
          <AvatarUpload />
          <button onClick={() => handleLogout()} disabled={isSubmitting}>X</button>
          <ul className={styles.nav}>
            <li className={styles.item}><a className={styles.link} onClick={() => setActiveSettings(true)}>Личные данные</a></li>
            <li className={styles.item}><a className={styles.link} onClick={() => setActiveSettings(false)}>Сменить пароль</a></li>
          </ul>
          {!activeSettings && <ChangePasswordForm />}
          {activeSettings && <ChangeProfileForm user={user} />}
        </div>
      )}
      {message && <ShowMessage msg={message} />}
    </main>
  )
}
