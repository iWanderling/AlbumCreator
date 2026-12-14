import type { Request, Response } from "express";
import { getProfileAvatar, getProfileById, updateProfile, getProfilePassword, uploadProfileAvatar, updateProfilePassword } from "../repositories/profileRepository.js";
import { responseSuccess } from "../utils/responseSuccess.js";
import { responseError } from "../utils/responseError.js";
import { uploadImage } from "../middlewares/multerMiddleware.js";
import bcrypt from "bcrypt";
import path from "path";

export function getProfile(req: Request, res: Response) {
  try {
    const profileId = req.user?.userId;

    if (!profileId) {
      return responseError(res, 400, "ID профиля не найдено");
    }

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

export function setProfileUpdates(req: Request, res: Response) {
  try {
    const profileId = req.user?.userId;

    if (!profileId) {
      return responseError(res, 400, "ID профиля не найдено");
    }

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

export async function changeProfilePassword(req: Request, res: Response) {
  try {
    const profileId = req.user?.userId;

    if (!profileId) {
      return responseError(res, 400, "ID профиля не найдено");
    }

    const passwords: UpdateProfilePasswordType = req.body;
    const previousPassword = getProfilePassword(Number(profileId));

    if (previousPassword) {
      const isPasswordValid = await bcrypt.compare(passwords.previous, previousPassword);
      if (!isPasswordValid) return responseError(res, 400, "Текущий пароль указан неверно");

      if (passwords.new === passwords.submit) {
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(passwords.new, saltRounds);
        updateProfilePassword(Number(profileId), passwordHash);
        return responseSuccess(res, 200, "Пароль изменён");
      }

      return responseError(res, 400, "Пароли не совпадают");
    }
    return responseError(res, 400, "Пользователь не найден");
  } catch (error) {
    return responseError(res, 400, "Не удалось изменить пароль");
  }
}

export const downloadProfileAvatar = (req: Request, res: Response) => {
  try {
    const profileId = req.user?.userId;

    if (!profileId) {
      return responseError(res, 400, "ID профиля не найдено");
    }

    const filename = getProfileAvatar(Number(profileId));

    if (!filename) return responseError(res, 400, "Не удалось получить аватарку");

    const filepath = path.resolve(process.cwd(), "uploads");

    return res.sendFile(filename, { root: filepath }, (err) => {
      if (err && !res.headersSent) {
        return responseError(res, 400, "Не удалось загрузить аватарку");
      }
    });

  } catch (error) {
    return responseError(res, 400, "Не удалось загрузить аватарку");
  }
}

export const uploadProfileAvatar2 = (req: Request, res: Response) => {

  const uploadScript = () => {
    try {
      const profileId = req.user?.userId;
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
