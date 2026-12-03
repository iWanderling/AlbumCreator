import styles from "./MyAlbums.module.css"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AlbumCover {
  title: string,
  albumId: number,
  cover: string
}

export default function MyAlbums() {

  const navigate = useNavigate();
  const [albums, setAlbums] = useState<AlbumCover[]>([]);

  const downloadAlbums = async () => {
    const res = await fetch("/api/albums/show", {
      method: "GET",
      credentials: "include"
    });

    if (res.ok) {
      const data: AlbumCover[] = await res.json();
      setAlbums(data);
    }
  };

  const deleteAlbum = async (albumId: number) => {
    const res = await fetch("/api/albums/delete", {
      method: "DELETE",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ albumId: albumId })
    });

    if (res.ok) {
      setAlbums((p) => p.filter(a => a.albumId !== albumId));
    }
  }

  useEffect(() => {
    downloadAlbums();
  }, []);

  return (
    <>
      <main className={styles.main}>
        <h2 className={styles.title}>
          Мои альбомы
        </h2>
        <div className={styles.profileAlbums}>
          {albums && albums.map((album, index) => (
            <div className={styles.albumBlock} key={index}>
              <div className={styles.album} key={index} onClick={() => navigate(`/profile/albums/${album.albumId}`)}>
                <img className={styles.albumImg} src={album.cover} />
                <div className={styles.albumTitle}>{album.title}</div>
              </div>
              <div className={styles.ruleButtons} >
                <button className={styles.ruleButton} onClick={() =>  navigate(`/profile/albums/${album.albumId}`)}>Редактировать</button>
                <button className={styles.ruleButton} onClick={() => deleteAlbum(album.albumId)}>Удалить</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}