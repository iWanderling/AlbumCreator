import { db } from "../db/database.js";

interface ShareAlbumType {
  album_id: string,
  title: string
}

export function getAlbumByProfileId(profileId: number) {
  const stmt = db.prepare(`
    SELECT album_id, title 
    FROM albums
    WHERE user_id=?
  `);

  const albums = stmt.all(profileId) as ShareAlbumType[] | undefined;
  return albums;
}

export function getAlbumTitleById(albumId: number) {
  const stmt = db.prepare(`SELECT title FROM albums WHERE album_id=?`);
  const album = stmt.get(albumId) as { title: string } | undefined;

  return album?.title;
}

interface ShareCoverType {
  images: string[]
}

export function getAlbumCoverById(albumId: number) {
  const stmt = db.prepare(`
    SELECT source
    FROM images
    WHERE album_id=?
  `);

  const album = stmt.get(albumId) as ShareCoverType;
  return album?.images[0];
}

export function getAlbumImages(albumId: number) {
  const stmt = db.prepare(`SELECT source FROM images WHERE album_id=?`);
  const data = stmt.all(albumId) as { source: string }[];

  return data;
}

interface ShareProfileType {
  name: string,
  surname: string,
  avatar: string
};

export function getProfileById(profileId: number) {
  const stmt = db.prepare(`
    SELECT name, surname, avatar 
    FROM users 
    WHERE user_id=?
  `);

  const profile = stmt.get(profileId) as ShareProfileType | undefined;
  return profile;
}

interface ShareUserType {
  user_id: string,
  name: string,
  surname: string,
  avatar: string
}

export function getAllUsers() {
  const stmt = db.prepare(`
    SELECT user_id, name, surname, avatar
    FROM users
  `);
  const users = stmt.all() as ShareUserType[] | undefined;
  return users;
}