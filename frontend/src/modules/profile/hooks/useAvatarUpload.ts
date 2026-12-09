import { useState, useEffect, useRef } from "react"
import { editProfileApi } from "@/modules/profile/api/profileApi";

export function useAvatarUpload() {
  const [image, setImage] = useState<string>();
  const inputFileRef = useRef<HTMLInputElement>(null);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadAvatar(file);
    e.target.value = "";
  };

  return { image, inputFileRef, handleFileChange };
}