import { useState } from "react"
import { editProfileApi } from "@/modules/profile/api/profileApi";
import { createMessage, type MessageType } from "@/components/ShowMessage/ShowMessage";

export function useChangePasswordForm() {
  const [message, setMessage] = useState<MessageType | null>();

  const changePassword = async (formData: FormData) => {
    const previous = formData.get("previous");
    const changed = formData.get("new");
    const submit = formData.get("submit-new");

    if (typeof previous === "string" && typeof changed === "string" && typeof submit === "string") {
      const payload = { previous, new: changed, submit };
      const res = await editProfileApi.changePassword(payload);

      if (res.ok) setMessage(createMessage("Пароль изменён!"));
      else setMessage(createMessage("Не удалось изменить пароль!"));
    }
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    changePassword(formData);
  };

  return { message, handleSubmit };
}