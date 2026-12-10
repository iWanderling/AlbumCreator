import { db } from "../db/database.js";

export function isUserExist(email: string): boolean {
  const stmt = db.prepare(`
    SELECT user_id
    FROM users
    WHERE email=?
  `);

  return Boolean(stmt.get(email));
}

export function createUser(email: string, password: string, name: string) {
  const stmt = db.prepare(`
    INSERT INTO users (email, password, name, surname, avatar)
    VALUES (?, ?, ?, ?, ?)
  `);

  return stmt.run(email, password, name, null, null);
}

export function getUserByEmail(email: string) {
  const stmt = db.prepare(`SELECT user_id, password FROM users WHERE email = ?`);
  return stmt.get(email) as { user_id: number, password: string } | undefined;
}
