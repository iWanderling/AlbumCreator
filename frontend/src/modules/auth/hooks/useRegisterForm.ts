import { useNavigate } from "react-router-dom";
import { createMessage, type MessageType } from "../../../components/ShowMessage/ShowMessage";
import { useState } from "react";
import { authApi } from "../api/authApi";

export function useRegisterForm() {
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setMessage(null);

    try {

      const formData = new FormData(e.currentTarget);
      const email = formData.get("email");
      const password = formData.get("password");
      const name = formData.get("name");

      if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        typeof name !== "string"
      ) {
        setMessage(createMessage("Данные введены неверно!"));
        return;
      }

      // if (!email.trim() || !password.trim() || !name.trim()) {
      //   setMessage(createMessage("Заполните все поля!"));
      //   return;
      // }

      setIsSubmitting(true);

      const payload = { email, password, name }
      const res = await authApi.register(payload);

      if (!res.ok) {
        setMessage(createMessage("Что-то пошло не так!"));
        return;
      }

      navigate("/login", { replace: true });

    } catch {
      setMessage(createMessage("Произошла ошибка, повторите позднее!"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return { message, isSubmitting, handleRegister };
}