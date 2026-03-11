import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getAllUsersController,
  updateUserController,
} from "../controllers/userControllers";
import { getUserById } from "../services/userService";
import {
  createUserSchema,
  getUserSchema,
  getUsersQuerySchema,
  updateUserSchema,
} from "../validations/userSchemas";
import { validate } from "../middlewares/validate";

const router = Router();

router.get("/", validate(getUsersQuerySchema), getAllUsersController);

router.get("/:id", validate(getUserSchema), getUserById);

router.post("/", validate(createUserSchema), createUserController);

router.put("/:id", validate(updateUserSchema), updateUserController);

router.delete("/:id", validate(getUserSchema), deleteUserController);

export default router;
