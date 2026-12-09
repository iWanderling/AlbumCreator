import styles from "@/pages/profile/styles/RegisteredProfiles.module.css";
import { useRegisteredProfiles } from "../hooks/useRegisteredProfiles";

export function RegisteredProfiles() {
  const { users, shareProfile } = useRegisteredProfiles();

  return (users &&
    <main className={styles.main}>
      <h2 className={styles.title}>Зарегистрированные пользователи</h2>
      <div className={styles.users}>
        {users && users.map((user, index) => (
          <div className={styles.card} key={index} onClick={() => shareProfile(user.user_id)}>
            <img className={styles.image} src={user.avatar} alt="profile" />
            <div className={styles.name}>{user.name} {user.surname}</div>
          </div>
        ))}
      </div>
    </main>
  )
}