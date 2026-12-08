import styles from "./MyAlbums.module.css"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";

interface AlbumCover {
  title: string,
  albumId: number,
  cover: string
}

function useAlbums() {
  const [albums, setAlbums] = useState<AlbumCover[]>([]);

  useEffect(() => {
    const downloadAlbums = async () => {
      const res = await albumsApi.downloadAlbums();
      const data = await res.json();
      if (res.ok && data) setAlbums(data);
    };
    downloadAlbums();
  }, []);

  const deleteAlbum = async (albumId: number) => {
    const res = await albumsApi.deleteAlbum(albumId);
    if (res.ok) setAlbums((p) => p.filter(a => a.albumId !== albumId));
  }

  return { albums, deleteAlbum };
}

export function AlbumsViewer() {
  const navigate = useNavigate();
  const { albums, deleteAlbum } = useAlbums();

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
                <img className={styles.albumImg} src={album.cover} alt="Album Cover" />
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