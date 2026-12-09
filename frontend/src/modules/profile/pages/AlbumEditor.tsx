import styles from "../styles/AlbumsEditor.module.css";
import { useAlbumEditor } from "../hooks/useAlbumEditor";

export function AlbumEditor() {
  const {
    title, album, tempImagesUrl, inputRef,
    handleSubmit, handleDownloadImages, deleteImage } = useAlbumEditor();

  return (
    <main className={styles.main}>
      <h2 className={styles.title}>{title}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.section}>
          <input
            className={styles.input}
            type="text"
            name="title"
            required
          />
        </div>
        <button
          className={styles.submitButton}
          type="submit"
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
          onClick={() => inputRef.current?.click()}
        >
          Загрузить изображения
        </button>
      </form>

      <div className={styles.images}>
        {album.map((image, index) => (
          <img
            className={styles.image}
            key={index}
            src={image.source}
            onClick={() => deleteImage(image.imageId)}
            alt="cover"
          />
        ))}
      </div>

      <div className={styles.images}>
        {tempImagesUrl && tempImagesUrl.map((image, index) => (
          <img
            className={styles.image}
            key={index}
            src={image}
            alt="image"
          />
        ))}
      </div>
    </main>
  )
}