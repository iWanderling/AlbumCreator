import { albumsApi } from "../api/albumsApi";
import { useEffect, useState } from "react";

interface AlbumCover {
  title: string,
  albumId: number,
  cover: string
};

export function useAlbumsViewer() {
  const [albums, setAlbums] = useState<AlbumCover[]>([]);

  useEffect(() => {
    const downloadAlbums = async () => {
      const res = await albumsApi.downloadAlbums();
      const data = await res.json();
      if (res.ok && data) setAlbums(data);
    };
    downloadAlbums();
  }, []);

  const deleteAlbum = async (albumId: number) => {
    const res = await albumsApi.deleteAlbum(albumId);
    if (res.ok) setAlbums((p) => p.filter(a => a.albumId !== albumId));
  }

  return { albums, deleteAlbum };
}