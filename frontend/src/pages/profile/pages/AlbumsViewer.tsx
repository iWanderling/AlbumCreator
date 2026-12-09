import styles from "../styles/AlbumViewer.module.css";
import { useNavigate } from "react-router-dom";
import { useAlbumsViewer } from "../hooks/useAlbumsViewer";

export function AlbumsViewer() {
  const navigate = useNavigate();
  const { albums, deleteAlbum } = useAlbumsViewer();

  return (
    <>
      <main className={styles.main}>
        <h2 className={styles.mainTitle}>
          Мои альбомы
        </h2>
        <div className={styles.albums}>
          {albums && albums.map((album, index) => (
            <div className={styles.section} key={index}>
              <div className={styles.album} key={index} onClick={() => navigate(`/profile/albums/${album.albumId}`)}>
                <img className={styles.albumCover} src={album.cover} alt="Album Cover" />
                <div className={styles.albumTitle}>{album.title}</div>
              </div>
              <div className={styles.ruleButtons} >
                <button className={styles.ruleButton} onClick={() => navigate(`/profile/albums/${album.albumId}`)}>Редактировать</button>
                <button className={styles.ruleButton} onClick={() => deleteAlbum(album.albumId)}>Удалить</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}