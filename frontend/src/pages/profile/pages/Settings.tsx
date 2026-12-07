import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { editProfileApi } from "../api/profileApi";
import type { UserSettings } from "../types";
import { AvatarUpload } from "../components/settings/AvatarUpload";
import { ChangeProfileForm } from "../components/settings/ChangeProfileForm";
import { ChangePasswordForm } from "../components/settings/ChangePasswordForm";
import styles from "@/pages/profile/styles/Profile.module.css";

function useProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserSettings | null>();
  const [activeSettings, setActiveSettings] = useState<boolean>(true);

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await editProfileApi.getProfile();
      const data = await res.json();
      if (res.ok && data) setUser(data);
    }
    downloadProfile();
  }, []);

  const handleLogout = async () => {
    const res = await editProfileApi.logout();
    if (res.ok) {
      setUser(null);
      navigate("/login", { replace: true });
    }
  };

  return { user, activeSettings, setActiveSettings, handleLogout };
}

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
