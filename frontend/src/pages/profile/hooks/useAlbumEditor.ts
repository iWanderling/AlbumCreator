import { useNavigate, useParams } from "react-router-dom";
import { albumsApi } from "../api/albumsApi";
import { useState, useEffect, useRef } from "react";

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

  useEffect(() => {
    const downloadAlbum = async () => {
      if (albumId) {
        const res = await albumsApi.downloadAlbum(albumId);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.title);
          setAlbum(data.images);
        }
      }
    };
    downloadAlbum();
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

    const formInfo = new FormData(e.target);
    const title = formInfo.get("title");
    const formData = new FormData();

    if (title) {
      formData.append("title", title);
      images.forEach((file: File) => {
        formData.append('images', file);
      });
    }

    if (albumId) {
      const res = await albumsApi.editAlbum(albumId, formData);
      if (res.ok) navigate("/profile/albums");
    }
  }

  const handleDownloadImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = Array.from(e.target.files || []);
    if (!files.length) return;

    const imagesUrl: string[] = [];
    files.forEach((file: File) => {
      imagesUrl.push(URL.createObjectURL(file));
    });

    setImages(files);
    setTempImagesUrl(imagesUrl);
  };

  const deleteImage = async (imageId: number) => {
    const res = await albumsApi.deleteImage(imageId);
    if (res.ok) setAlbum((p) => p.filter(a => a.imageId !== imageId));
  };

  return { title, album, tempImagesUrl, inputRef, handleSubmit, handleDownloadImages, deleteImage }
}