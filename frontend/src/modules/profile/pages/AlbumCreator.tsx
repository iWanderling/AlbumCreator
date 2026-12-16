import styles from "../styles/AlbumCreator.module.css"
import { useAlbumCreator } from "../hooks/useAlbumCreator";
import { ShowMessage } from "../../../components/ShowMessage/ShowMessage";

export function AlbumCreator() {
  const {
    imagesUrl, inputRef,
    message, isSubmitting,
    handleSubmit, handleDownloadImages
  } = useAlbumCreator();

  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <h2 className={styles.title}>Создать альбом</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.section}>
            <label className={styles.label} htmlFor="album-title">Название альбома</label>
            <input
              id="album-title"
              className={styles.input}
              type="text"
              name="title"
              required
            />
          </div>
          <button
            className={styles.submitButton}
            type="submit"
            disabled={isSubmitting}
          >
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
            disabled={isSubmitting}
          >
            Загрузить изображения
          </button>
        </form>
        <div className={styles.images}>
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
      {message && <ShowMessage msg={message} />}
    </main>
  )
}
