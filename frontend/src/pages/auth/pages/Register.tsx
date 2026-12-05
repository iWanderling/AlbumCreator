import styles from "../styles/Auth.module.css"
import { RegisterForm } from "../components/RegisterForm";
import { AuthHeader } from "../components/AuthHeader";
import { FormHeader } from "../components/FormHeader";
import { useGuestGuard } from "../hooks/useGuestGuard";

export function Register() {
  useGuestGuard();
  return (
    <>
      <AuthHeader />
      <main className={styles.main}>
        <FormHeader authMode={"register"} />
        <RegisterForm />
      </main>
    </>
  )
}