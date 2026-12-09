import styles from "../styles/ShowMessage.module.css";
import { useState, useRef, useEffect } from "react";

export interface MessageType {
  text: string,
  id: number
}

export function createMessage(text: string): MessageType {
  return { text, id: Date.now() };
}

export function ShowMessage({ msg }: { msg: MessageType | null }) {
  const [message, setMessage] = useState<MessageType | null>();
  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const showMessageStatus = async () => {
      setMessage(msg);
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
      messageTimerRef.current = setTimeout(() => setMessage({ text: "", id: Date.now() }), 2000);
    };

    showMessageStatus();
  }, [msg]);

  return (
    message && message.text && <div className={styles.message}>{message.text}</div>
  );
}