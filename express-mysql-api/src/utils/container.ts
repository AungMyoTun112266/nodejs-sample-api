import { Pool } from "mysql2/promise";
import { IUserRepository } from "../interfaces/IUserRepository";
import { IUserService } from "../interfaces/IUserService";
import { UserRepository } from "../repositories/UserRepository";
import { UserService } from "../services/UserService";
import { UserController } from "../controllers/UserController";

export class Container {
  private static instances: Map<string, any> = new Map();

  static register<T>(token: string, factory: () => T): void {
    this.instances.set(token, factory);
  }

  static get<T>(token: string): T {
    const factory = this.instances.get(token);
    if (!factory) {
      throw new Error(`No factory registered for token: ${token}`);
    }
    return factory();
  }
}

// Registration function
export function setupDependencyInjection(db: Pool) {
  // Register Repository
  Container.register<IUserRepository>(
    "UserRepository",
    () => new UserRepository(db)
  );

  // Register Service
  Container.register<IUserService>(
    "UserService",
    () => new UserService(Container.get<IUserRepository>("UserRepository"))
  );

  // Register Controller
  Container.register<UserController>(
    "UserController",
    () => new UserController(Container.get<IUserService>("UserService"))
  );
}
