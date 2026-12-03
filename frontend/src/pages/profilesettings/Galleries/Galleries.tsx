import { useRef, useState } from "react"
import styles from "./Galleries.module.css"
import { useNavigate } from "react-router-dom";

export default function Galleries() {

  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<File[]>([]);
  const [imagesUrl, setImagesUrl] = useState<string[]>();
  const navigate = useNavigate();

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

    const res = await fetch('/api/albums/create', {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    if (res.ok) navigate("/albums");
  }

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
              hidden />
            <button
              className={styles.submitButton} type="button"
              onClick={() => inputRef.current?.click()}>
              Загрузить изображения
            </button>
          </form>
          {/* <div className={styles.albumTitle}>{title}</div> */}
          <div className={styles.albumImages}>
            {imagesUrl && imagesUrl.map((image, index) => (
              <img className={styles.image} key={index} src={image} />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}