import { Request, Response } from "express";
import { IUserService } from "../interfaces/IUserService";
import { ApiResponse } from "../utils/response";
import { PaginationOptions } from "../types";

export class UserController {
  constructor(private userService: IUserService) {}

  getAllUsers = async (req: Request, res: Response) => {
    try {
      const options: PaginationOptions = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortBy: req.query.sortBy as string,
        sortOrder: (req.query.sortOrder as "ASC" | "DESC") || "ASC",
      };

      const result = await this.userService.getAllUsers(options);
      ApiResponse.success(
        res,
        result.data,
        "Users retrieved successfully",
        result.data.length
      );
    } catch (error) {
      console.error("Get all users error:", error);
      ApiResponse.error(res, "Failed to retrieve users", 500);
    }
  };

  getUserById = async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      const user = await this.userService.getUserById(userId);
      return ApiResponse.success(res, user, "User retrieved successfully");
    } catch (error: any) {
      console.error("Get user by ID error:", error);

      if (error.message === "User not found") {
        return ApiResponse.error(res, error.message, 404);
      }

      return ApiResponse.error(res, "Failed to retrieve user", 500);
    }
  };

  createUser = async (req: Request, res: Response) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return ApiResponse.error(
          res,
          "Name, email, and password are required",
          400
        );
      }

      const newUser = await this.userService.createUser({
        name,
        email,
        password,
        role,
      });

      return ApiResponse.success(
        res,
        newUser,
        "User created successfully",
        undefined,
        201
      );
    } catch (error: any) {
      console.error("Create user error:", error);

      if (error.message === "User with this email already exists") {
        return ApiResponse.error(res, error.message, 409);
      }

      return ApiResponse.error(res, "Failed to create user", 500);
    }
  };

  updateUser = async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      const { name, email, role } = req.body;

      const updatedUser = await this.userService.updateUser(userId, {
        name,
        email,
        role,
      });

      return ApiResponse.success(res, updatedUser, "User updated successfully");
    } catch (error: any) {
      console.error("Update user error:", error);

      if (error.message === "User not found") {
        return ApiResponse.error(res, error.message, 404);
      }

      if (error.message === "Email already in use") {
        return ApiResponse.error(res, error.message, 409);
      }

      return ApiResponse.error(res, "Failed to update user", 500);
    }
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id);

      if (isNaN(userId)) {
        return ApiResponse.error(res, "Invalid user ID", 400);
      }

      const deletedUser = await this.userService.deleteUser(userId);
      return ApiResponse.success(res, deletedUser, "User deleted successfully");
    } catch (error: any) {
      console.error("Delete user error:", error);

      if (error.message === "User not found") {
        return ApiResponse.error(res, error.message, 404);
      }

      return ApiResponse.error(res, "Failed to delete user", 500);
    }
  };
}
