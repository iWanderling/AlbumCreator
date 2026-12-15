import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi } from "../api/authApi";
import { type MessageType, createMessage } from "../../../components/ShowMessage/ShowMessage";

export function useLoginForm() {
  const navigate = useNavigate();
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setMessage(null);

    try {
      const formData = new FormData(e.currentTarget);
      const login = formData.get("login");
      const password = formData.get("password");

      if (typeof login !== "string" || typeof password !== "string") {
        setMessage(createMessage("Данные введены неверно!"));
        return;
      }

      setIsSubmitting(true);

      const payload = { login, password };
      const res = await authApi.login(payload);

      if (!res.ok) {
        setMessage(createMessage("Неверный логин или пароль!"));
        return;
      }
      navigate("/profile", { replace: true });

    } catch (error) {
      setMessage(createMessage("Ошибка авторизации, попробуйте позднее!"));
      return;
    } finally {
      setIsSubmitting(false);
    }
  }

  return { message, isSubmitting, handleLogin };
}