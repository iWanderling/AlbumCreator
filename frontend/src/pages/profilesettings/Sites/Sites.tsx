import { useState, useEffect } from "react"
import styles from "./Sites.module.css"
import { useNavigate } from "react-router-dom";

interface User {
  user_id: number,
  name: string,
  surname: string,
  avatar: string
}

export default function Sites() {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const downloadUsers = async () => {
      const res = await fetch("/api/share/users", {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });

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

  return (users &&
    <main className={styles.main}>
      <h2 className={styles.mainTitle}>Зарегистрированные пользователи</h2>
      <div className={styles.usersBlock}>
        {users && users.map((user, index) => (
          <div className={styles.userCard} key={index} onClick={() => shareProfile(user.user_id)}>
            <img className={styles.userCardImage} src={user.avatar} />
            <div className={styles.userCardName}>{user.name} {user.surname}</div>
          </div>
        ))}
      </div>
    </main>
  )
}