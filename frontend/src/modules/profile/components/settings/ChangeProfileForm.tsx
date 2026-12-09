import { useChangeProfileForm } from "@/modules/profile/hooks/useChangeProfileForm";
import styles from "@/pages/profile/styles/ProfileSettings.module.css";
import { ShowMessage } from "@/components/ShowMessage/ShowMessage";
import type { UserSettings } from "@/modules/profile/types";

export function ChangeProfileForm({ user }: { user: UserSettings }) {
  const { profile, message, handleSubmitChanges } = useChangeProfileForm(user);

  return (profile &&
    <>
      <form
        className={styles.form}
        onSubmit={handleSubmitChanges}
      >
        <div className={styles.section}>
          <label className={styles.label}>Ваше имя и фамилия</label>
          <div className={styles.fullNameSection}>
            <input
              className={styles.input}
              type="text"
              name="name"
              defaultValue={profile.name}
              placeholder="Имя"
            />
            <input
              className={styles.input}
              type="text"
              name="surname"
              defaultValue={profile.surname?.toString()}
              placeholder="Фамилия"
            />
          </div>
        </div>
        <div className={styles.section}>
          <label className={styles.label}>Ваш E-Mail</label>
          <input
            className={styles.input}
            type="email"
            name="email"
            defaultValue={profile.email}
            placeholder="E-mail"
          />
        </div>
        <button
          className={styles.submitButton}
          type="submit"
        >
          Сохранить изменения
        </button>
        {message && <ShowMessage msg={message} />}
      </form>
    </>
  )
}
