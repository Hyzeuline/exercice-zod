import { NextFunction, Request, Response } from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../services/userService";
import { IUser } from "../models/User";

export const getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const role = req.query.role as "admin" | "user" | "moderator" | undefined;
    const isActive =
      req.query.isActive !== undefined
        ? req.query.isActive === "true"
        : undefined;

    const result = await getAllUsers({
      page,
      limit,
      role,
      isActive,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getUserByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await getUserById(req.params.id as string);
    if (!user) {
      console.log("user non trouvé");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const createUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await createUser(req.body);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const updateUserController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = updateUser(req.params.id as string, req.body as IUser);
    if (!user) {
      console.log("user non trouvé");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const deleteUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await deleteUser(req.params.id as string);
    if (!user) {
      console.log("user non trouvé");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};
