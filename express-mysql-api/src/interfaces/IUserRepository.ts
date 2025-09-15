import { User } from "../models/User";
import { PaginationOptions, PaginatedResponse } from "../types";

export interface IUserRepository {
  findAll(options?: PaginationOptions): Promise<PaginatedResponse<User>>;
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: Omit<User, "id" | "created_at" | "updated_at">): Promise<User>;
  update(id: number, user: Partial<User>): Promise<User | null>;
  delete(id: number): Promise<boolean>;
  exists(id: number): Promise<boolean>;
  count(): Promise<number>;
}
