import "./Album.module.css"
import styles from "./Album.module.css"
import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

export default function Album() {

  const [title, setTitle] = useState<string>()
  const [album, setAlbum] = useState<string[]>([]);
  const albumId = useParams()["album_id"];
  const navigate = useNavigate();

  useEffect(() => {
    const downloadAlbum = async () => {
      const res = await fetch(`/api/share/albums/${albumId}`, {
        method: "GET",
        credentials: "include",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        const data = await res.json();
        console.log(data);
        setTitle(data.title);
        setAlbum(data.sources);
      }
    }
    downloadAlbum();
  }, []);

  return (
    <>
      <main className={styles.main}>
        <div className={styles.content}>
          <button onClick={() => navigate(-1)}>X</button>
          <div className={styles.albumTitle}>{title}</div>
          <div className={styles.albumImages}>
            {album.map((image, index) => (
              <img className={styles.image} key={index} src={image} />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}