import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { User, Album } from "../types";
import { shareApi } from "../api/shareApi";

export function useProfileSharer() {
  const profileId = useParams()["profile_id"];
  const [user, setUser] = useState<User>();
  const [albums, setAlbums] = useState<Album[]>();

  useEffect(() => {
    const downloadProfile = async () => {
      if (profileId) {
        const res = await shareApi.shareProfile(profileId)
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setAlbums(data.albums);
        }
      }
    }
    downloadProfile();
  }, []);

  return { user, albums };
}
