import { useNavigate } from "react-router-dom";
import { createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import { useState } from "react";
import { authApi } from "../api/authApi";

export function useRegisterForm() {
  const [message, setMessage] = useState<MessageType | null>();
  const navigate = useNavigate();

  async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    const name = formData.get("name");

    if (typeof email === "string" && typeof password === "string" && typeof name === "string") {
      const payload = { email, password, name }
      const res = await authApi.register(payload);

      if (res.ok) navigate("/login", { replace: true });
      else setMessage(createMessage("Что-то пошло не так!"));
    }
  }

  return { message, handleRegister };
}