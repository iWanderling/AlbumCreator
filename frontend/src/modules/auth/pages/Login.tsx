import styles from "../styles/Auth.module.css"
import { LoginForm } from "../components/LoginForm";
import { AuthHeader } from "../components/AuthHeader";
import { FormHeader } from "../components/FormHeader";
import { useGuestGuard } from "../hooks/useGuestGuard";

export function Login() {
  useGuestGuard();
  return (
    <>
      <AuthHeader />
      <main className={styles.main}>
        <FormHeader authMode={"login"} />
        <LoginForm />
      </main>
    </>
  )
}