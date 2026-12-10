import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";
import { db } from "../db/database.js";
import multer from "multer";
import path from "path";
import crypto from "crypto";

export function createAlbum(req: any, res: Response) {

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    }
  });

  const upload = multer({ storage }).array("images", 100);
  upload(req, res, (err) => {
    if (err) return responseError(res, 500, err.message);
    if (!req.files) return responseError(res, 400, "Файл не выбран");

    const title = req.body.title;
    const files = req.files;
    const userId = req.user.userId;

    const createAlbumStatement = db.prepare(`
      INSERT INTO albums (title, user_id)
      VALUES (?, ?)
      `);
    let info = createAlbumStatement.run(title, userId);

    const albumId = info.lastInsertRowid;
    for (let i of files) {
      let addImageStatement = db.prepare(`
        INSERT INTO images (source, album_id)
        VALUES (?, ?)
        `);
      info = addImageStatement.run(i.filename, albumId);
    };

    res.status(200).json({ albumId });
  })
}

export function showAlbums(req: any, res: Response) {
  const userId = req.user.userId;
  const toResponse: any[] = [];

  const getAlbumsStatement = db.prepare(`
    SELECT album_id, title FROM albums
    WHERE user_id=?
    `);
  let data: any = getAlbumsStatement.all(userId);

  const getImagesStatement = db.prepare(`
      SELECT source FROM images
      WHERE album_id=?
  `);

  for (let album of data) {
    let albumId = album.album_id;
    let albumTitle = album.title;

    let data: any = getImagesStatement.get(albumId);
    toResponse.push({
      title: albumTitle,
      cover: `/api/images/a/${data.source}`,
      albumId
    });
  }

  res.status(200).json(toResponse);
}

export function deleteAlbum(req: any, res: Response) {
  const albumId = req.body.albumId;

  const deleteAlbumStatement = db.prepare(`
    DELETE FROM albums
    WHERE album_id=?
    `);
  const data = deleteAlbumStatement.run(albumId);

  res.status(200).json({ status: "ok" });
}

export function editAlbum(req: any, res: Response) {
  const userId = req.user.userId;
  const albumId: any = req.params.album_id;

  const getAlbumTitleStatement = db.prepare(`
    SELECT title
    FROM albums
    WHERE album_id=?
    `);
  const albumInfo: any = getAlbumTitleStatement.get(albumId);

  const getAlbumStatement = db.prepare(`
    SELECT * 
    FROM images
    WHERE album_id=?
    `);

  const imagesInfo: any[] = getAlbumStatement.all(albumId);
  const imagesResponse: any = [];

  imagesInfo.forEach(image => {
    imagesResponse.push({
      imageId: image.image_id,
      source: `/api/images/a/${image.source}`
    })
  });

  res.status(200).json({
    title: albumInfo.title,
    images: imagesResponse
  });
}

export function saveAlbumChanges(req: any, res: Response) {

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    }
  });

  const upload = multer({ storage }).array("images", 100);

  upload(req, res, (err) => {
    if (err) return responseError(res, 500, err.message);
    if (!req.files) return responseError(res, 400, "Файл не выбран");

    const album_id: any = req.params.album_id;
    const title = req.body.title;
    const images = req.files;

    const saveNewTitleStatement = db.prepare(`
      UPDATE albums
      SET title=?
      WHERE album_id=?
      `);
    let titleInfo = saveNewTitleStatement.run(title, album_id);

    let addImageStatement = db.prepare(`
        INSERT INTO images (source, album_id)
        VALUES (?, ?)
        `);
    for (let i of images) {
      let info = addImageStatement.run(i.filename, album_id);
    };

    res.status(200).json({ status: "ok" });
  })
}
