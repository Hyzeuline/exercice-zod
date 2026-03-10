import { NextFunction, Request, Response } from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../services/userService";
import { IUser } from "../models/User";

export const getAllUsersController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const filters: any = {};
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    if (req.query.isActive) {
      filters.status = { isActive: req.query.isActive };
    }
    const users = getAllUsers(limit, skip, filters);
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const getUserByIdController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = getUserById(req.params.id as string);
    if (!user) {
      console.log("user non trouvé");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const createUserController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = createUser(req.body as IUser);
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

export const deleteUserController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = deleteUser(req.params.id as string);
    if (!user) {
      console.log("user non trouvé");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};
