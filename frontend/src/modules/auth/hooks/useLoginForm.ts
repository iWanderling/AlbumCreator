import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi } from "../api/authApi";
import { type MessageType, createMessage } from "../../../components/ShowMessage/ShowMessage";

export function useLoginForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState<MessageType | null>();

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const login = formData.get("login");
    const password = formData.get("password");

    if (typeof login === "string" && typeof password === "string") {
      const payload = { login, password };
      const res = await authApi.login(payload);

      if (res.ok) navigate("/profile", { replace: true });
      else setMessage(createMessage("Неверный логин или пароль!"));
    }
  }

  return { message, handleLogin };
}