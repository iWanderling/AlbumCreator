import { db } from "../db/database.js";
import path from "path";

interface ProfileType {
  email: string,
  name: string,
  surname: string
}

export function getProfileById(profileId: number) {
  const stmt = db.prepare(`SELECT email, name, surname FROM users WHERE user_id = ?`);
  const profile = stmt.get(profileId) as ProfileType | undefined;
  return profile;
}

interface UpdateProfileType {
  email: string,
  name: string,
  surname: string
}

export function updateProfile(profileId: number, updates: UpdateProfileType) {
  const stmt = db.prepare(`
    UPDATE users
    SET email=?, name=?, surname=?
    WHERE user_id=?
  `);

  stmt.run(updates.email, updates.name, updates.surname, profileId);
}

interface UpdatePasswordType {
  previous: string,
  new: string,
  submit: string
}

type UpdatePasswordStates = "changed" | "different" | "incorrect";

export function updateProfilePassword(profileId: number, passwords: UpdatePasswordType): UpdatePasswordStates {
  const getPasswordStmt = db.prepare(` SELECT password FROM users WHERE user_id=? `);
  const profile = getPasswordStmt.get(profileId) as { password: string } | undefined;

  if (profile) {
    const currentPassword = profile.password;

    if (currentPassword && passwords.previous === currentPassword) {
      if (passwords.new === passwords.submit) {
        const update = db.prepare(`UPDATE users SET password=? WHERE user_id=? `);
        update.run(passwords.submit, profileId);
        return "changed";
      }
      return "different";
    }
  }
  return "incorrect";
}

export function getProfileAvatar(profileId: number): string {
  const stmt = db.prepare(` SELECT avatar FROM users WHERE user_id=? `);
  const profile = stmt.get(profileId) as { avatar: string };

  const src = profile.avatar;
  const filepath = path.resolve(process.cwd(), "uploads");
  const filename = path.join(filepath, src);

  return filename;
}

export function uploadProfileAvatar(profileId: number, filename: string) {
  const stmt = db.prepare(` UPDATE users SET avatar=? WHERE user_id=? `);
  stmt.run(filename, profileId);
}