import { db } from "../db/database.js";

export function getAlbumTitleById(albumId: number) {
  const stmt = db.prepare(`SELECT title FROM albums WHERE album_id=?`);
  const album = stmt.get(albumId) as { title: string } | undefined;

  return album?.title;
}

export function getAlbumImages(albumId: number) {
  [...[]];
}