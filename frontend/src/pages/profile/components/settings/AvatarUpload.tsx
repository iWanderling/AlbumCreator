import { useState, useEffect, useRef } from "react"
import { editProfileApi } from "@/pages/profile/api/profileApi";
import styles from "@/pages/profile/styles/Profile.module.css";

function useAvatar() {
  const [image, setImage] = useState<string>();

  useEffect(() => {
    const downloadAvatar = async () => {
      const res = await editProfileApi.getAvatar();
      if (res.ok) setImage(res.url);
    }
    downloadAvatar();
  }, []);

  const uploadAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);

    const res = await editProfileApi.changeAvatar(formData);

    if (res.ok) {
      const data = await res.json();
      setImage(data.avatarSrc);
    }
  };

  return { image, uploadAvatar };
}

export function AvatarUpload() {
  const { image, uploadAvatar } = useAvatar();
  const inputFileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadAvatar(file);
    e.target.value = "";
  }

  return (
    <div className={styles.avatar}>
      <img className={styles.avatarImg} src={image} alt="Аватар пользователя" />
      <input
        ref={inputFileRef}
        onChange={handleFileChange}
        type="file"
        accept="image/*"
        hidden />
      <button type="button" className={styles.avatarDownloadButton} onClick={() => { inputFileRef.current?.click() }}>Загрузить фото</button>
    </div >
  )
}