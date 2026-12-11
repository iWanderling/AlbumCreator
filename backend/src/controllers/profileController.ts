import type { Request, Response } from "express";
import { getProfileAvatar, getProfileById, updateProfile, updateProfilePassword, uploadProfileAvatar } from "../repositories/profileRepository.js";
import { responseSuccess } from "../utils/responseSuccess.js";
import { responseError } from "../utils/responseError.js";
import { uploadImage } from "../middlewares/multerMiddleware.js";

interface ProfileRequest extends Request {
  user: { userId: string }
}

export function getProfile(req: ProfileRequest, res: Response) {
  try {
    const profileId = req.user.userId;
    const profile = getProfileById(Number(profileId));
    if (profile) return responseSuccess(res, 200, "Профиль загружен");
    return responseError(res, 400, "Профиль не найден");
  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить профиль");
  }
}

interface ProfileUpdatesType {
  email: string,
  name: string,
  surname: string
}

export function setProfileUpdates(req: ProfileRequest, res: Response) {
  try {
    const profileId = req.user.userId;
    const updates: ProfileUpdatesType = req.body;
    updateProfile(Number(profileId), updates);
    return responseSuccess(res, 200, "Данные профиля обновлены");
  } catch (error) {
    responseError(res, 400, "Не удалось обновить данные профиля");
  }
};

interface UpdateProfilePasswordType {
  previous: string,
  new: string,
  submit: string
}

export function changeProfilePassword(req: ProfileRequest, res: Response) {
  try {
    const profileId = req.user.userId;
    const passwords: UpdateProfilePasswordType = req.body;

    const status = updateProfilePassword(Number(profileId), passwords);

    switch (status) {
      case "changed": return responseSuccess(res, 200, "Пароль изменён");
      case "different": return responseError(res, 400, "Пароли не совпадают");
      case "incorrect": return responseError(res, 400, "Текущий пароль указан неверно");
      default: throw new Error("Не удалось изменить пароль");
    }

  } catch (error) {
    return responseError(res, 400, "Не удалось изменить пароль");
  }
}

export const downloadProfileAvatar = (req: ProfileRequest, res: Response) => {
  const profileId = req.user.userId;
  const filename = getProfileAvatar(Number(profileId));
  res.sendFile(filename);
}

export const uploadProfileAvatar2 = (req: ProfileRequest, res: Response) => {

  const uploadScript = () => {
    try {
      const profileId = req.user.userId;
      const filename = req.file?.filename;

      if (profileId && filename) {
        uploadProfileAvatar(Number(profileId), filename);
        return responseSuccess(res, 200, "Изображение загружено");
      }
      return responseError(res, 400, "Изображение не найдено");
    } catch (error) {
      return responseError(res, 400, "Не удалось загрузить изображение");
    }
  }

  uploadImage(req, res, uploadScript);
}
