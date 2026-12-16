import { useNavigate, useParams } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";
import { useState, useEffect, useRef } from "react";
import { type MessageType, createMessage } from "../../../components/ShowMessage/ShowMessage";

interface Image {
  imageId: number,
  source: string
}

export function useAlbumEditor() {
  const navigate = useNavigate();
  const albumId = useParams()["album_id"];
  const [title, setTitle] = useState<string>();
  const [album, setAlbum] = useState<Image[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [tempImagesUrl, setTempImagesUrl] = useState<string[]>();
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!albumId) return;
    let isCancelled = false;

    const downloadAlbum = async () => {
      try {
        const res = await albumsApi.downloadAlbum(albumId);
        if (!isCancelled && res.ok) {
          const data = await res.json();
          setTitle(data.title);
          setAlbum(data.images);
        }
      } catch {
        if (!isCancelled) setMessage(createMessage("Не удалось загрузить альбом!"));
      }
    };

    downloadAlbum();

    return () => {
      isCancelled = true;
    }
  }, [albumId]);

  useEffect(() => {
    return () => {
      if (tempImagesUrl) {
        tempImagesUrl.forEach((url) => URL.revokeObjectURL(url));
      }
    };
  }, [tempImagesUrl]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setMessage(null);

    try {
      const formInfo = new FormData(e.target);
      const title = formInfo.get("title");
      const formData = new FormData();

      if (!title) {
        setMessage(createMessage("Название не может быть пустым"));
        return;
      }

      setIsSubmitting(true);

      formData.append("title", title);
      images.forEach((file: File) => {
        formData.append('images', file);
      });

      if (!albumId) {
        setMessage(createMessage("Не удалось получить данные альбома"));
        return;
      }

      const res = await albumsApi.editAlbum(albumId, formData);
      if (!res.ok) {
        setMessage(createMessage("Не удалось получить данные!"));
        return;
      }
      navigate("/profile/albums");

    } catch {
      setMessage(createMessage("Произошла ошибка!"));
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDownloadImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(null);
    try {
      const files: File[] = Array.from(e.target.files || []);
      if (!files.length) {
        setMessage(createMessage("Необходимо загрузить изображения!"));
        return;
      }

      const imagesUrl: string[] = [];
      files.forEach((file: File) => {
        imagesUrl.push(URL.createObjectURL(file));
      });

      setImages(files);
      setTempImagesUrl(imagesUrl);

    } catch {
      setMessage(createMessage("Произошла ошибка!"));
    }
  };

  const deleteImage = async (imageId: number) => {
    if (isSubmitting) return;
    setMessage(null);
    try {
      setIsSubmitting(true);
      const res = await albumsApi.deleteImage(imageId);
      if (!res.ok) {
        setMessage(createMessage("Не удалось удалить изображение"));
        return;
      }
      setAlbum((p) => p.filter(a => a.imageId !== imageId));
    } catch {
      setMessage(createMessage("Произошла ошибка!"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return { title, album, tempImagesUrl, inputRef, message, isSubmitting, handleSubmit, handleDownloadImages, deleteImage }
}