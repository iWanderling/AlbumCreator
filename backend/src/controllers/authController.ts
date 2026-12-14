import type { Request, Response } from "express";
import { authCreateSessionCookie } from "../middlewares/authMiddleware.js";
import { isUserExist, createUser, getUserByEmail } from "../repositories/authRepository.js";
import { responseError } from "../utils/responseError.js";
import { responseSuccess } from "../utils/responseSuccess.js";
import bcrypt from "bcrypt";

export function authLogout(req: Request, res: Response) {
  res.clearCookie("accessToken", {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  return responseSuccess(res, 200, "Успешный выход со страницы");
}

export async function authRegister(req: Request, res: Response) {
  const { email, password, name } = req.body;

  try {
    if (!email || !password || !name) {
      return responseError(res, 400, "Не все поля введены!");
    }

    if (isUserExist(email)) {
      return responseError(res, 400, "Пользователь уже существует!");
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    createUser(email, passwordHash, name);
    return responseSuccess(res, 201, "Успешная регистрация!");
  }
  catch (error) {
    return responseError(res, 400, "Регистрация не удалась!");
  }
}

export function authLogin(req: Request, res: Response) {
  const { email, password } = req.body;

  try {
    const user = getUserByEmail(email);

    if (user && password === user.password) {
      authCreateSessionCookie(res, user.user_id);
      return responseSuccess(res, 200, "Успешный вход!");
    }
    return responseError(res, 401, "Неправильный логин или пароль!");
  } catch (error) {
    return responseError(res, 400, "Произошла ошибка!");
  }
}

export function authEnter(req: Request, res: Response) {
  responseSuccess(res, 200, "Успешный вход!");
}