import { useNavigate, useParams } from "react-router-dom"
import styles from "./Profile.module.css"
import { useEffect, useState } from "react";

interface Album {
  album_id: number,
  title: string,
  cover: string
}

interface User {
  name: string,
  surname: string,
  avatar: string
}

export default function Profile() {

  const navigate = useNavigate();
  const profileId = useParams()["profile_id"];
  const [user, setUser] = useState<User>();
  const [albums, setAlbums] = useState<Album[]>();

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await fetch(`/api/share/profiles/${profileId}`, {
        method: "GET",
        credentials: "include",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setAlbums(data.albums);
      }
    }
    downloadProfile();
  }, []);

  return (user &&
    <>
      <main className={styles.mainProfile}>
        <div className={styles.profileInfo}>
          <img className={styles.profileAvatar} src={user.avatar} />
          <div className={styles.profileTitle}>{user.name}</div>
        </div>
        <div className={styles.profileAlbums}>
          {albums && albums.map((album, index) => (
            <div className={styles.album} key={index} onClick={() => navigate(`/share/albums/${album.album_id}`)}>
              <img className={styles.albumImg} src={album.cover} />
              <div className={styles.albumTitle}>{album.title}</div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}