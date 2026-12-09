import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { editProfileApi } from "../api/profileApi";
import type { UserSettings } from "../types";

export function useProfileSettings() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserSettings | null>();
  const [activeSettings, setActiveSettings] = useState<boolean>(true);

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await editProfileApi.getProfile();
      const data = await res.json();
      if (res.ok && data) setUser(data);
    }
    downloadProfile();
  }, []);

  const handleLogout = async () => {
    const res = await editProfileApi.logout();
    if (res.ok) {
      setUser(null);
      navigate("/login", { replace: true });
    }
  };

  return { user, activeSettings, setActiveSettings, handleLogout };
}