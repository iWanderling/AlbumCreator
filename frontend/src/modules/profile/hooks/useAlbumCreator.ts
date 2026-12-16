import { useRef, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";
import { type MessageType, createMessage } from "../../../components/ShowMessage/ShowMessage";

export function useAlbumCreator() {

  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [imagesUrl, setImagesUrl] = useState<string[]>();
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if (imagesUrl) {
        imagesUrl.forEach((url) => URL.revokeObjectURL(url));
      }
    };
  }, [imagesUrl]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setMessage(null);

    try {
      const formInfo = new FormData(e.target);
      const title = formInfo.get("title");
      const formData = new FormData();

      if (!title) {
        setMessage(createMessage("Название не введено!"));
        return;
      }
      if (!images.length) {
        setMessage(createMessage("Изображения не загружены!"));
        return;
      }

      setIsSubmitting(true);

      formData.append("title", title);
      images.forEach((file: File) => {
        formData.append('images', file);
      });

      const res = await albumsApi.createAlbum(formData);
      if (!res.ok) {
        setMessage(createMessage("Что-то пошло не так!"));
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
      setImagesUrl(imagesUrl);

    } catch {
      setMessage(createMessage("Произошла ошибка!"));
    }
  }

  return { imagesUrl, inputRef, message, isSubmitting, handleSubmit, handleDownloadImages };
}