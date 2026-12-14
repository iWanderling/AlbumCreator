import { db } from "../db/database.js";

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

export function getProfilePassword(profileId: number): string | undefined {
  const stmt = db.prepare(` SELECT password FROM users WHERE user_id=? `);
  const profile = stmt.get(profileId) as { password: string } | undefined;
  return profile?.password;
}

export function updateProfilePassword(profileId: number, password: string) {
  const stmt = db.prepare(`UPDATE users SET password=? WHERE user_id=? `);
  stmt.run(password, profileId);
}

export function getProfileAvatar(profileId: number): string {
  const stmt = db.prepare(` SELECT avatar FROM users WHERE user_id=? `);
  const profile = stmt.get(profileId) as { avatar: string };
  const src = profile.avatar;
  return src;
}

export function uploadProfileAvatar(profileId: number, filename: string) {
  const stmt = db.prepare(` UPDATE users SET avatar=? WHERE user_id=? `);
  stmt.run(filename, profileId);
}