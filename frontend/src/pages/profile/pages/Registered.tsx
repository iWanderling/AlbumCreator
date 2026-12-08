import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import styles from "@/pages/profile/styles/Profile.module.css";
import { registeredApi } from "../api/registeredApi";

interface RegisteredUser {
  user_id: number,
  name: string,
  surname: string,
  avatar: string
}

function useDownload() {
  const [users, setUsers] = useState<RegisteredUser[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const downloadUsers = async () => {
      const res = await registeredApi.downloadProfiles();

      const data = await res.json();
      if (res.ok && data) {
        setUsers(data);
      };
    }
    downloadUsers();
  }, []);

  const shareProfile = (userId: number) => {
    navigate(`/share/profiles/${userId}`)
  }

  return { users, shareProfile };
}

export default function Registered() {
  const { users, shareProfile } = useDownload();

  return (users &&
    <main className={styles.main}>
      <h2 className={styles.mainTitle}>Зарегистрированные пользователи</h2>
      <div className={styles.usersBlock}>
        {users && users.map((user, index) => (
          <div className={styles.userCard} key={index} onClick={() => shareProfile(user.user_id)}>
            <img className={styles.userCardImage} src={user.avatar} alt="profile" />
            <div className={styles.userCardName}>{user.name} {user.surname}</div>
          </div>
        ))}
      </div>
    </main>
  )
}