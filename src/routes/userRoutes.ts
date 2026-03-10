import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getAllUsersController,
  updateUserController,
} from "../controllers/userControllers";
import { getUserById } from "../services/userService";

const router = Router();

router.get("/api/users", getAllUsersController);

router.get("/api/users/:id", getUserById);

router.post("/api/users", createUserController);

router.put("/api/users/:id", updateUserController);

router.delete("/api/users/:id", deleteUserController);

export default router;
