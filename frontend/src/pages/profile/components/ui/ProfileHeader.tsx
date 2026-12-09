import styles from "@/pages/profile/styles/ProfileHeader.module.css";
import { editProfileApi } from "@/pages/profile/api/profileApi";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProfileHeader() {
  const navigate = useNavigate();
  const [image, setImage] = useState<string>();

  useEffect(() => {
    const downloadAvatar = async () => {
      const res = await editProfileApi.getAvatar();
      if (res.ok) setImage(res.url);
    }
    downloadAvatar();
  }, [image]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.content}>
          <div
            className={styles.logo}
            onClick={() => navigate("/profile")}
          >
            Album Creator
          </div>
          <ul className={styles.nav}>
            <li className={styles.item}>
              <a className={styles.link} onClick={() => navigate("sites")}>Сеть</a>
            </li>
            <li className={styles.item}>
              <a className={styles.link} onClick={() => navigate("galleries")}>Создать</a>
            </li>
            <li className={styles.item}>
              <a className={styles.link} onClick={() => navigate("albums")}>Альбомы</a>
            </li>
            <li className={styles.item}>
              <img
                className={styles.button}
                src={image}
                onClick={() => navigate("settings")}
              />
            </li>
          </ul>
        </div>
      </header >
    </>
  )
}