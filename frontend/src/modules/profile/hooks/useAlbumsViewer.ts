import { albumsApi } from "../api/albumsApi";
import { useEffect, useState } from "react";
import { createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";

interface AlbumCover {
  title: string,
  albumId: number,
  cover: string
};

export function useAlbumsViewer() {
  const [albums, setAlbums] = useState<AlbumCover[]>([]);
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    let isCancelled = false;
    setMessage(null);

    const downloadAlbums = async () => {
      try {
        const res = await albumsApi.downloadAlbums();

        if (!isCancelled && res.ok) {
          const data = await res.json();
          if (!isCancelled && data) setAlbums(data);
        } else if (!isCancelled && !res.ok) {
          setMessage(createMessage("Не удалось загрузить альбомы!"));
        }
      } catch {
        if (!isCancelled) setMessage(createMessage("Не удалось загрузить альбомы!"));
      }
    };

    downloadAlbums();

    return () => {
      isCancelled = true;
    }
  }, []);

  const deleteAlbum = async (albumId: number) => {
    if (isSubmitting) return;
    setMessage(null);

    try {
      setIsSubmitting(true);
      const res = await albumsApi.deleteAlbum(albumId);
      if (!res.ok) {
        setMessage(createMessage("Не удалось удалить альбом!"));
        return;
      }
      setAlbums((p) => p.filter(a => a.albumId !== albumId));
    } catch {
      setMessage(createMessage("Не удалось удалить альбом!"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return { message, isSubmitting, albums, deleteAlbum };
}