import type { Request, Response } from "express";
import { db } from "../db/database.js";

export function showAlbum(req: Request, res: Response) {
  const albumId = req.params.album_id;
  const sources: string[] = [];

  const getAlbumTitleStatement = db.prepare(`
    SELECT title
    FROM albums
    WHERE album_id=?
    `);
  const titleInfo: any = getAlbumTitleStatement.get(albumId);
  const title = titleInfo.title;

  const getAlbumStatement = db.prepare(`
    SELECT source
    FROM images
    WHERE album_id=?
    `);
  const data: any = getAlbumStatement.all(albumId);

  for (let i of data) sources.push(`/api/images/a/${i.source}`);
  res.status(200).json(
    {
      title,
      sources
    });
}

export function showProfile(req: Request, res: Response) {
  const userId = req.params.profile_id;
  const albums: any[] = [];

  const getUserInfoStatement = db.prepare(`
    SELECT name, surname, avatar
    FROM users
    WHERE user_id=?
    `);
  const user: any = getUserInfoStatement.get(userId);
  user.avatar = `/api/images/u/${user.avatar}`;

  const getUserAlbumsStatement = db.prepare(`
    SELECT * 
    FROM albums
    WHERE user_id=?
    `);
  const albumsData: any = getUserAlbumsStatement.all(userId);

  const getAlbumCover = db.prepare(`
    SELECT source
    FROM images
    WHERE album_id=?`);

  for (let album of albumsData) {
    const image: any = getAlbumCover.get(album.album_id);
    albums.push({
      album_id: album.album_id,
      title: album.title,
      cover: `/api/images/a/${image.source}`
    });
  }

  res.status(200).json({
    user,
    albums
  })
}

export function showUsers(req: Request, res: Response) {
  const getUsersStatement = db.prepare(`
    SELECT user_id, name, surname, avatar
    FROM users
    `);
  const data: any = getUsersStatement.all();
  for (let user of data) user.avatar = `/api/images/a/${user.avatar}`;
  res.status(200).json(data);
}