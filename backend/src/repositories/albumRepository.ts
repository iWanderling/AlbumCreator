import { db } from "../db/database.js";

export function createNewAlbum(profileId: number, title: string) {
  const stmt = db.prepare(`
    INSERT INTO albums (title, user_id)
    VALUES (?, ?)
  `);

  const album = stmt.run(title, profileId);
  const albumId = album.lastInsertRowid;

  return albumId;
}

export function uploadImageToAlbum(albumId: number, filename: string) {
  const stmt = db.prepare(`
    INSERT INTO images (source, album_id)
    VALUES (?, ?)
  `);

  stmt.run(filename, albumId);
}

export function getAllAlbums(profileId: string) {
  const stmt = db.prepare(`
    SELECT album_id, title FROM albums
    WHERE user_id=?
  `);
  const albums = stmt.all(profileId) as { album_id: number, title: string }[];
  return albums;
}

export function getAlbumCover(albumId: number) {
  const stmt = db.prepare(`
    SELECT source FROM images
    WHERE album_id=?
  `);
  const album = stmt.get(albumId) as { source: string };
  return album.source;
}

export function deleteAlbumById(albumId: number) {
  const stmt = db.prepare(`
    DELETE FROM albums
    WHERE album_id=?
  `);
  stmt.run(albumId);
}

export function deleteImageById(imageId: number) {
  const stmt = db.prepare(`
    DELETE FROM images
    WHERE image_id=?
  `);
  stmt.run(imageId);
}

export function getAlbumTitle(albumId: number) {
  const stmt = db.prepare(`
    SELECT title
    FROM albums
    WHERE album_id=?
  `);
  const album = stmt.get(albumId) as { title: string };
  return album.title;
}

export function getAlbumImages(albumId: number) {
  const stmt = db.prepare(`
    SELECT (image_id, source)
    FROM images
    WHERE album_id=?
  `);
  const images = stmt.all(albumId) as { image_id: string, source: string }[];
  return images;
}

export function changeAlbumTitle(albumId: number, title: string) {
  const stmt = db.prepare(`
    UPDATE albums
    SET title=?
    WHERE album_id=?
  `);
  stmt.run(title, albumId);
}
