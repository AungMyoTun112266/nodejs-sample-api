import { User } from "../models/User";
import { PaginationOptions, PaginatedResponse } from "../types";

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: "admin" | "user";
}

export interface IUserService {
  getAllUsers(options?: PaginationOptions): Promise<PaginatedResponse<User>>;
  getUserById(id: number): Promise<User>;
  createUser(userData: CreateUserDto): Promise<User>;
  updateUser(id: number, userData: UpdateUserDto): Promise<User>;
  deleteUser(id: number): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;
}
