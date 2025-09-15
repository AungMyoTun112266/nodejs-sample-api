import { Router } from "express";
import { UserController } from "../controllers/UserController";

export function createUserRoutes(userController: UserController): Router {
  const router = Router();

  // User routes
  router.get("/", userController.getAllUsers);
  router.get("/:id", userController.getUserById);
  router.post("/", userController.createUser);
  router.put("/:id", userController.updateUser);
  router.delete("/:id", userController.deleteUser);

  return router;
}
