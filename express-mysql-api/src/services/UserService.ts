import bcrypt from "bcryptjs";
import {
  IUserService,
  CreateUserDto,
  UpdateUserDto,
} from "../interfaces/IUserService";
import { IUserRepository } from "../interfaces/IUserRepository";
import { User } from "../models/User";
import { PaginationOptions, PaginatedResponse } from "../types";

export class UserService implements IUserService {
  constructor(private userRepository: IUserRepository) {}

  async getAllUsers(
    options?: PaginationOptions
  ): Promise<PaginatedResponse<User>> {
    return this.userRepository.findAll(options);
  }

  async getUserById(id: number): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  async createUser(userData: CreateUserDto): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

    // Create user
    const newUser = new User({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || "user",
    });

    return this.userRepository.create(newUser);
  }

  async updateUser(id: number, userData: UpdateUserDto): Promise<User> {
    // Check if user exists
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error("User not found");
    }

    // Check if email is being changed and already exists
    if (userData.email && userData.email !== existingUser.email) {
      const emailExists = await this.userRepository.findByEmail(userData.email);
      if (emailExists) {
        throw new Error("Email already in use");
      }
    }

    const updatedUser = await this.userRepository.update(id, userData);
    if (!updatedUser) {
      throw new Error("Failed to update user");
    }

    return updatedUser;
  }

  async deleteUser(id: number): Promise<User> {
    // Check if user exists
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error("User not found");
    }

    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      throw new Error("Failed to delete user");
    }

    return existingUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }
}
