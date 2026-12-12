import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";
import { changeAlbumTitle, createNewAlbum, deleteAlbumById, getAlbumCover, getAlbumImages, getAlbumTitle, getAllAlbums, uploadImageToAlbum } from "../repositories/albumRepository.js";
import { uploadImages } from "../middlewares/multerMiddleware.js";
import { responseSuccess } from "../utils/responseSuccess.js";

interface ProfileRequest extends Request {
  user: { userId: string }
}

export function createAlbum(req: ProfileRequest, res: Response) {

  const uploadScript = () => {
    try {
      const title = req.body.title;
      const files = req.files;
      const profileId = req.user.userId;

      if (!profileId) {
        return responseError(res, 400, "Профиль не найден");
      }

      if (Array.isArray(files)) {
        const albumId = Number(createNewAlbum(Number(profileId), title));

        for (let f of files) {
          uploadImageToAlbum(albumId, f.filename);
        }
        return responseSuccess(res, 200, "Альбом успешно создан");
      } else {
        return responseError(res, 400, "Необходимо загрузить фотографии");
      }
    } catch (error) {
      return responseError(res, 400, "Не удалось создать альбом");
    }
  }
  uploadImages(req, res, uploadScript);
}

interface OwnAlbums {
  title: string,
  cover: string,
  albumId: number
}

export function showAlbums(req: ProfileRequest, res: Response) {
  try {
    const profileId = req.user.userId;
    const toResponse: OwnAlbums[] = [];

    if (!profileId) {
      return responseError(res, 400, "Не удалось загрузить профиль");
    }

    const albums = getAllAlbums(profileId);
    const src = (cover: string) => `/api/images/a/${cover}`;

    for (let album of albums) {
      let albumId = album.album_id;
      let title = album.title;
      let cover = src(getAlbumCover(albumId));
      toResponse.push({ albumId, title, cover });
    }

    return responseSuccess(res, 200, "Все альбомы загружены", toResponse);
  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить альбомы");
  }
}

export function deleteAlbum(req: Request, res: Response) {
  try {
    const albumId = req.body.albumId;
    deleteAlbumById(albumId);
    return responseSuccess(res, 200, "Альбом удалён");
  } catch (error) {
    return responseError(res, 400, "Не удалось удалить альбом");
  }
}

interface ImagesToResponse {
  imageId: string,
  source: string
}

export function editAlbum(req: Request, res: Response) {
  try {
    const albumId = req.params.album_id;

    const title = getAlbumTitle(Number(albumId));
    const images = getAlbumImages(Number(albumId));
    const imagesToResponse: ImagesToResponse[] = [];

    images.forEach(image => {
      imagesToResponse.push({
        imageId: image.image_id,
        source: `/api/images/a/${image.source}`
      })
    });

    return responseSuccess(res, 200, "Альбом загружен", { title, images: imagesToResponse });
  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить альбом");
  }
}

export function saveAlbumChanges(req: any, res: Response) {
  const uploadScript = () => {
    try {
      const albumId = req.params.album_id;
      const title = req.body.title;
      const files = req.files;

      changeAlbumTitle(albumId, title);
      for (let f of files) {
        uploadImageToAlbum(albumId, f.filename);
      }

      return responseSuccess(res, 200, "Изменения сохранены");
    } catch (error) {
      return responseError(res, 400, "Не удалось сохранить изменения");
    }
  }

  uploadImages(req, res, uploadScript);
}