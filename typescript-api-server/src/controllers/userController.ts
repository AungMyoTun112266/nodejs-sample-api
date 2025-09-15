import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { UserModel } from "../models/user";
import { ApiResponse } from "../utils/response";
import { userValidation } from "../middleware/validation";

export class UserController {
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = await UserModel.findAll();
      ApiResponse.success(
        res,
        users,
        "Users retrieved successfully",
        users.length
      );
    } catch (error) {
      console.error("Get all users error:", error);
      ApiResponse.error(res, "Failed to retrieve users", 500);
    }
  }

  static async getUserById(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      const user = await UserModel.findById(userId);
      if (!user) {
        return ApiResponse.error(res, "User not found", 404);
      }

      return ApiResponse.success(res, user, "User retrieved successfully");
    } catch (error) {
      console.error("Get user by ID error:", error);
      return ApiResponse.error(res, "Failed to retrieve user", 500);
    }
  }

  static async createUser(req: Request, res: Response) {
    try {
      const { error } = userValidation.validate(req.body);
      if (error) {
        return ApiResponse.error(res, error.details[0].message, 400);
      }

      const { name, email, password, role } = req.body;

      // Check if user already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return ApiResponse.error(
          res,
          "User with this email already exists",
          409
        );
      }

      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const newUser = await UserModel.create({
        name,
        email,
        password: hashedPassword,
        role: role || "user",
      });

      return ApiResponse.success(
        res,
        newUser,
        "User created successfully",
        undefined,
        201
      );
    } catch (error) {
      console.error("Create user error:", error);
      return ApiResponse.error(res, "Failed to create user", 500);
    }
  }

  static async updateUser(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      const { name, email, role } = req.body;

      // Check if user exists
      const existingUser = await UserModel.findById(userId);
      if (!existingUser) {
        return ApiResponse.error(res, "User not found", 404);
      }

      // Check if email is being changed and already exists
      if (email && email !== existingUser.email) {
        const emailExists = await UserModel.findByEmail(email);
        if (emailExists) {
          return ApiResponse.error(res, "Email already in use", 409);
        }
      }

      const updatedUser = await UserModel.update(userId, {
        name,
        email,
        role,
      });

      return ApiResponse.success(res, updatedUser, "User updated successfully");
    } catch (error) {
      console.error("Update user error:", error);
      return ApiResponse.error(res, "Failed to update user", 500);
    }
  }

  static async deleteUser(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      // Check if user exists
      const existingUser = await UserModel.findById(userId);
      if (!existingUser) {
        return ApiResponse.error(res, "User not found", 404);
      }

      const deleted = await UserModel.delete(userId);

      if (!deleted) {
        return ApiResponse.error(res, "Failed to delete user", 500);
      }

      return ApiResponse.success(
        res,
        existingUser,
        "User deleted successfully"
      );
    } catch (error) {
      console.error("Delete user error:", error);
      return ApiResponse.error(res, "Failed to delete user", 500);
    }
  }
}
