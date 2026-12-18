import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { editProfileApi } from "../api/profileApi";
import type { UserSettings } from "../types";
import { createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";

const ERROR_MESSAGE_TEXT = "Не удалось загрузить данные профиля!";
const ERROR_LOGOUT_TEXT = "Что-то пошло не так!";

export function useProfileSettings() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserSettings | null>(null);
  const [activeSettings, setActiveSettings] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<MessageType | null>(null);

  useEffect(() => {
    let isCancelled = false;
    setMessage(null);

    const downloadProfile = async () => {
      try {
        const res = await editProfileApi.getProfile();

        if (!isCancelled) {
          if (res.ok && !isCancelled) {
            const data = await res.json();
            if (data && !isCancelled) setUser(data);
            else if (!data) setMessage(createMessage(ERROR_MESSAGE_TEXT));
          } else {
            setMessage(createMessage(ERROR_MESSAGE_TEXT));
          }
        }
      } catch {
        if (!isCancelled) setMessage(createMessage(ERROR_MESSAGE_TEXT));
      }
    }
    downloadProfile();

    return () => {
      isCancelled = true;
    }
  }, []);

  const handleLogout = async () => {
    if (isSubmitting) return;
    setMessage(null);

    try {
      setIsSubmitting(true);
      const res = await editProfileApi.logout();
      if (res.ok) {
        setUser(null);
        navigate("/login", { replace: true });
      } else {
        setMessage(createMessage(ERROR_LOGOUT_TEXT));
      }
    } catch {
      setMessage(createMessage(ERROR_LOGOUT_TEXT));
    } finally {
      setIsSubmitting(false);
    }
  };

  return { message, isSubmitting, user, activeSettings, setActiveSettings, handleLogout };
}