import styles from "../styles/AlbumSharer.module.css";
import { useNavigate } from "react-router-dom";
import { useAlbumSharer } from "../hooks/useAlbumSharer";

export function AlbumSharer() {

  const navigate = useNavigate();
  const { title, album } = useAlbumSharer();

  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <button onClick={() => navigate(-1)}>X</button>
        <div className={styles.title}>{title}</div>
        <div className={styles.images}>
          {album.map((image, index) => (
            <img
              className={styles.image}
              key={index}
              src={image}
              alt="image"
            />
          ))}
        </div>
      </div>
    </main>
  )
}