import styles from "./MyAlbums.module.css"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function MyAlbums() {

  const navigate = useNavigate();
  const [albums, setAlbums] = useState<{ title: string, url: string }[]>([]);

  const downloadAlbums = async () => {
    const res = await fetch("/api/albums", {
      method: "GET",
      credentials: "include"
    });

    if (res.ok) {
    }
  };

  const deleteAlbum = async (albumId: number) => {
    const res = await fetch("/api/albums", {
      method: "DELETE",
      credentials: "include",
      body: JSON.stringify({ albumId })
    });
  }

  useEffect(() => {
    downloadAlbums();
  }, [albums]);

  return (
    <>
      <main className={styles.main}>
        <h2 className={styles.title}>
          Мои альбомы
        </h2>
        <div className={styles.profileAlbums}>
          {albums && albums.map((album, index) => (
            <div className={styles.albumBlock} key={index}>
              <div className={styles.album} key={index} onClick={() => navigate(`/album/${album.title}`)}>
                <img className={styles.albumImg} src={album.url} />
                <div className={styles.albumTitle}>{album.title}</div>
              </div>
              <div className={styles.ruleButtons} >
                <button className={styles.ruleButton} onClick={() => navigate(`${album.title}`)}>Редактировать</button>
                <button className={styles.ruleButton} onClick={() => deleteAlbum(album.title)}>Удалить</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}