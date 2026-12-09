import { useEffect, useState } from "react";
import { shareApi } from "../api/shareApi";
import { useParams } from "react-router-dom";

export function useAlbumSharer() {
  const albumId = useParams()["album_id"];
  const [title, setTitle] = useState<string>()
  const [album, setAlbum] = useState<string[]>([]);

  useEffect(() => {
    const downloadAlbum = async () => {
      if (albumId) {
        const res = await shareApi.shareAlbum(albumId);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.title);
          setAlbum(data.sources);
        }
      }
    }
    downloadAlbum();
  }, []);

  return { title, album };
}
