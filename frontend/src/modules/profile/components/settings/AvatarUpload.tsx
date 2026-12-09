import { useAvatarUpload } from "@/modules/profile/hooks/useAvatarUpload";
import styles from "@/pages/profile/styles/ProfileSettings.module.css";

export function AvatarUpload() {
  const { image, inputFileRef, handleFileChange } = useAvatarUpload();

  return (
    <div className={styles.avatar}>
      <img
        className={styles.img}
        src={image}
        alt="Аватар пользователя"
      />
      <input
        ref={inputFileRef}
        onChange={handleFileChange}
        type="file"
        accept="image/*"
        hidden
      />
      <button
        className={styles.downloadImageButton}
        type="button"
        onClick={() => { inputFileRef.current?.click() }}
      >
        Загрузить фото
      </button>
    </div >
  )
}