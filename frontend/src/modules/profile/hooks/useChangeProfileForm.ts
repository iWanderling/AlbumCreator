import { useState, useEffect } from "react"
import { editProfileApi } from "@/modules/profile/api/profileApi";
import { createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";
import type { UserSettings } from "@/modules/profile/types";

export function useChangeProfileForm(user: UserSettings) {
  const [profile, setProfile] = useState<UserSettings>();
  const [message, setMessage] = useState<MessageType | null>();

  useEffect(() => {
    if (user) setProfile(user);
  }, [user]);

  const changeProfile = async (formData: FormData) => {
    const email = formData.get("email");
    const name = formData.get("name");
    const surname = formData.get("surname");

    if (typeof email === "string" && typeof name === "string" && typeof surname === "string") {
      const payload = { email, name, surname };
      const res = await editProfileApi.changeProfile(payload);
      if (res.ok) {
        setProfile(payload);
        setMessage(createMessage("Данные изменены!"));
      }
      else setMessage(createMessage("Что-то пошло не так!"));
    }
  }

  const handleSubmitChanges = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    changeProfile(formData);
  }

  return { profile, message, handleSubmitChanges };
}