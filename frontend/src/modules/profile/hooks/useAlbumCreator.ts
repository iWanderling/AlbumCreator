import { useRef, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";

export function useAlbumCreator() {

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