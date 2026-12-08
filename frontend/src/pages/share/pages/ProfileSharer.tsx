import { Link } from "react-router-dom"
import { useProfileSharer } from "../hooks/useProfileSharer";
import styles from "./Profile.module.css";

export function ProfileSharer() {
  const { user, albums } = useProfileSharer();

  return (user &&
    <main className={styles.mainProfile}>
      <div className={styles.profileInfo}>
        <img className={styles.profileAvatar} src={user.avatar} alt="image" />
        <div className={styles.profileTitle}>{user.name}</div>
      </div>
      <div className={styles.profileAlbums}>
        {albums && albums.map((album, index) => (
          <Link
            to={`/share/albums/${album.album_id}`}
            className={styles.album}
            key={index}
          >
            <img className={styles.albumImg} src={album.cover} alt="image" />
            <div className={styles.albumTitle}>{album.title}</div>
          </Link>
        ))}
      </div>
    </main>
  )
}