import type { Request, Response } from "express";
import { getAlbumByProfileId, getAlbumCoverById, getAlbumImages, getAlbumTitleById, getAllUsers, getProfileById } from "../repositories/shareRepository.js";
import { responseSuccess } from "../utils/responseSuccess.js";
import { responseError } from "../utils/responseError.js";

export function showAlbum(req: Request, res: Response) {
  try {
    const albumId = req.params.album_id;
    const sources: string[] = [];

    const title = getAlbumTitleById(Number(albumId));

    if (title) {
      const images = getAlbumImages(Number(albumId));
      for (let i of images) sources.push(`/api/images/a/${i.source}`);
    } else {
      return responseError(res, 400, "Не удалось найти альбом!");
    }

    return responseSuccess(res, 200, "Альбом загружен", { title, sources });
  } catch (error) {
    responseError(res, 400, "Не удалось загрузить альбом!");
  }
}

export function showProfile(req: Request, res: Response) {
  try {
    const profileId = req.params.profile_id;
    const albumsToResponse: any[] = [];

    const profile = getProfileById(Number(profileId));

    if (profile) {
      profile.avatar = `/api/images/u/${profile.avatar}`;
      const albums = getAlbumByProfileId(Number(profileId));

      if (albums) {
        for (let album of albums) {
          const albumId = album.album_id;
          const title = album.title;
          const cover = getAlbumCoverById(Number(albumId));
          albumsToResponse.push({ albumId, title, cover });
        }

        return responseSuccess(res, 200, "Профиль загружен", { profile, albums });
      } else {
        return responseError(res, 400, "Альбомы не найдены");
      }
    }
    return responseError(res, 400, "Профиль не найден");
  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить профиль");
  }

}

export function showUsers(req: Request, res: Response) {
  const apiPath = (source: string) => `/api/images/a/${source}`;

  try {
    const users = getAllUsers();
    if (users) {
      for (let user of users) user.avatar = apiPath(user.avatar);
      return responseSuccess(res, 200, "Все пользователи сайта загружены");
    }
    return responseError(res, 400, "Пользователи не найдены");
  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить пользователей");
  }
}