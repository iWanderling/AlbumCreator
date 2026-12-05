import styles from "../../styles/ProfileHeader.module.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProfileHeader() {

  const navigate = useNavigate();
  const [image, setImage] = useState<string>();

  useEffect(() => {
    const downloadAvatar = async () => {
      const res = await fetch("/api/settings/avatar", {
        method: "GET",
        credentials: "include"
      });

      if (res.ok) {
        setImage(res.url);
      }
    }
    downloadAvatar();
  }, [image]);

  return (
    <>
      <header className={styles.profileHeader}>
        <div className={styles.headerContent}>
          <div className={styles.logo} onClick={() => navigate("/profile")}>Album Creator</div>
          <ul className={styles.headerNav}>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => navigate("sites")}>Сеть</a></li>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => navigate("galleries")}>Создать</a></li>
            <li className={styles.navItem}><a className={styles.navLink} onClick={() => navigate("albums")}>Альбомы</a></li>
            <li className={styles.profileSettings}>
              <img className={styles.profileSettingsButton} src={image} onClick={() => navigate("settings")}></img>
            </li>
          </ul>
        </div>
      </header >
    </>
  )
}