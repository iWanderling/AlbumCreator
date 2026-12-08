import { useRef, useState, useEffect } from "react"
import styles from "./Galleries.module.css"
import { useNavigate } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";

function useAlbumCreator() {

  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [imagesUrl, setImagesUrl] = useState<string[]>();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (imagesUrl) {
        imagesUrl.forEach((url) => URL.revokeObjectURL(url));
      }
    };
  }, [imagesUrl]);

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

    const res = await albumsApi.createAlbum(formData);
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
    setImagesUrl(imagesUrl);
  }

  return { images, imagesUrl, inputRef, handleSubmit, handleDownloadImages };
}

export function AlbumCreator() {

  const { imagesUrl, inputRef, handleSubmit, handleDownloadImages } = useAlbumCreator();

  return (
    <>
      <main className={styles.main}>
        <div className={styles.content}>
          <h2 className={styles.title}>Создать альбом</h2>
          <form onSubmit={handleSubmit} className={styles.formData}>
            <div className={styles.formBlock}>
              <label className={styles.formLabel}>Название альбома</label>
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
              hidden
            />
            <button
              className={styles.submitButton}
              type="button"
              onClick={() => inputRef.current?.click()}
            >
              Загрузить изображения
            </button>
          </form>
          <div className={styles.albumImages}>
            {imagesUrl && imagesUrl.map((image, index) => (
              <img
                className={styles.image}
                key={index}
                src={image}
                alt="temp-image"
              />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
