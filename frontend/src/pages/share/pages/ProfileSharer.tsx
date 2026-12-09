import { Link } from "react-router-dom"
import { useProfileSharer } from "../hooks/useProfileSharer";
import styles from "../styles/ProfileSharer.module.css";

export function ProfileSharer() {
  const { user, albums } = useProfileSharer();

  return (user &&
    <main className={styles.main}>
      <div className={styles.info}>
        <img className={styles.avatar} src={user.avatar} alt="image" />
        <div className={styles.title}>{user.name}</div>
      </div>
      <div className={styles.albums}>
        {albums && albums.map((album, index) => (
          <Link
            to={`/share/albums/${album.album_id}`}
            className={styles.album}
            key={index}
          >
            <img className={styles.albumCover} src={album.cover} alt="image" />
            <div className={styles.albumTitle}>{album.title}</div>
          </Link>
        ))}
      </div>
    </main>
  )
}