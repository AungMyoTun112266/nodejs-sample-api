import { Pool } from "mysql2/promise";
import { IUserRepository } from "../interfaces/IUserRepository";
import { IUserService } from "../interfaces/IUserService";
import { UserRepository } from "../repositories/UserRepository";
import { UserService } from "../services/UserService";
import { UserController } from "../controllers/UserController";

export interface DIContainer {
  userRepository: IUserRepository;
  userService: IUserService;
  userController: UserController;
}

export function createDIContainer(db: Pool): DIContainer {
  // Create instances with proper dependency injection
  const userRepository = new UserRepository(db);
  const userService = new UserService(userRepository);
  const userController = new UserController(userService);

  return {
    userRepository,
    userService,
    userController,
  };
}
