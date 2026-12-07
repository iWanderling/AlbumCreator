import styles from "./EditAlbums.module.css"
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Image {
  imageId: number,
  source: string
}

export default function EditAlbums() {

  const navigate = useNavigate();
  const albumId = useParams()["album_id"];
  const [title, setTitle] = useState<string>();
  const [album, setAlbum] = useState<Image[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [imagesTempUrl, setImagesTempUrl] = useState<string[]>();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const downloadAlbum = async () => {
      const res = await fetch(`/api/albums/edit/${albumId}`, {
        method: "GET",
        credentials: "include",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        const data = await res.json();
        setTitle(data.title);
        setAlbum(data.images);
      }
    }
    downloadAlbum();
  }, [])

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formInfo = new FormData(e.target);
    const title = formInfo.get("title");
    const formData = new FormData();

    if (title) {
      formData.append("title", title);
      images.forEach((file: File) => {
        formData.append('images', file);
      });
    }

    const res = await fetch(`/api/albums/edit/${albumId}`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    if (res.ok) navigate("/profile/albums");
  }

  const handleDownloadImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = Array.from(e.target.files || []);
    if (!files.length) return;

    const imagesUrl: string[] = [];
    files.forEach((file: File) => {
      imagesUrl.push(URL.createObjectURL(file));
    });

    setImages(files);
    setImagesTempUrl(imagesUrl);
  }

  const deleteImage = async (imageId: number) => {
    const res = await fetch(`/api/albums/edit/${imageId}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json'
      },
    });

    if (res.ok) {
      setAlbum((p) => p.filter(a => a.imageId !== imageId));
    }
  }

  return (
    <>
      <main className={styles.main}>
        <h2 className={styles.title}>{title}</h2>
        <form onSubmit={handleSubmit} className={styles.formData}>
          <div className={styles.formBlock}>
            <input
              className={styles.formDataInput}
              type="text"
              name="title"
              required
            />
          </div>
          <button
            className={styles.submitButton}
            type="submit">
            Сохранить
          </button>
          <input
            ref={inputRef}
            onChange={handleDownloadImages}
            type="file"
            accept="image/*"
            multiple
            hidden />
          <button
            className={styles.submitButton}
            onClick={() => inputRef.current?.click()}>
            Загрузить изображения
          </button>
        </form>
        <div className={styles.images}>
          {album && album.map((image, index) => (
            <img className={styles.albumImg} key={index} src={image.source} onClick={() => deleteImage(image.imageId)} />
          ))}
        </div>
        <div className={styles.images}>
          {imagesTempUrl && imagesTempUrl.map((image, index) => (
            <img className={styles.albumImg} key={index} src={image} />
          ))}
        </div>
      </main>
    </>
  )
}