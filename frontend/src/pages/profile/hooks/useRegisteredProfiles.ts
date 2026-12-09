import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { registeredApi } from "../api/registeredApi";

interface RegisteredProfile {
  user_id: number,
  name: string,
  surname: string,
  avatar: string
}

export function useRegisteredProfiles() {
  const [users, setUsers] = useState<RegisteredProfile[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const downloadUsers = async () => {
      const res = await registeredApi.downloadProfiles();

      const data = await res.json();
      if (res.ok && data) {
        setUsers(data);
      };
    }
    downloadUsers();
  }, []);

  const shareProfile = (userId: number) => {
    navigate(`/share/profiles/${userId}`)
  }

  return { users, shareProfile };
}