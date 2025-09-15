import { Pool, RowDataPacket } from "mysql2/promise";
import { IUserRepository } from "../interfaces/IUserRepository";
import { User } from "../models/User";
import { BaseRepository } from "./BaseRepository";
import { PaginationOptions, PaginatedResponse } from "../types";

interface UserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: "admin" | "user";
  created_at: Date;
  updated_at: Date;
}

export class UserRepository extends BaseRepository implements IUserRepository {
  constructor(db: Pool) {
    super(db);
  }

  async findAll(options?: PaginationOptions): Promise<PaginatedResponse<User>> {
    const baseQuery =
      "SELECT id, name, email, role, created_at, updated_at FROM users";
    const { query } = this.buildPaginationQuery(baseQuery, options);

    const rows = await this.executeQuery<UserRow>(query);
    const total = await this.count();

    const users = rows.map((row) => new User(row));
    const limit = options?.limit || 10;
    const page = options?.page || 1;

    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: number): Promise<User | null> {
    const query =
      "SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?";
    const rows = await this.executeQuery<UserRow>(query, [id]);

    return rows.length > 0 ? new User(rows[0]) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const query =
      "SELECT id, name, email, password, role, created_at, updated_at FROM users WHERE email = ?";
    const rows = await this.executeQuery<UserRow>(query, [email]);

    return rows.length > 0 ? new User(rows[0]) : null;
  }

  async create(
    userData: Omit<User, "id" | "created_at" | "updated_at">
  ): Promise<User> {
    const query =
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    const result = await this.executeUpdate(query, [
      userData.name,
      userData.email,
      userData.password,
      userData.role,
    ]);

    const newUser = await this.findById(result.insertId);
    if (!newUser) {
      throw new Error("Failed to create user");
    }

    return newUser;
  }

  async update(id: number, userData: Partial<User>): Promise<User | null> {
    const fields = Object.keys(userData).filter(
      (key) => key !== "id" && key !== "created_at" && key !== "updated_at"
    );

    if (fields.length === 0) {
      return this.findById(id);
    }

    const values = fields.map((field) => userData[field as keyof User]);
    const setClause = fields.map((field) => `${field} = ?`).join(", ");

    const query = `UPDATE users SET ${setClause} WHERE id = ?`;
    await this.executeUpdate(query, [...values, id]);

    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const query = "DELETE FROM users WHERE id = ?";
    const result = await this.executeUpdate(query, [id]);

    return result.affectedRows > 0;
  }

  async exists(id: number): Promise<boolean> {
    const query = "SELECT 1 FROM users WHERE id = ? LIMIT 1";
    const rows = await this.executeQuery(query, [id]);

    return rows.length > 0;
  }

  async count(): Promise<number> {
    const query = "SELECT COUNT(*) as count FROM users";
    const rows = await this.executeQuery<RowDataPacket & { count: number }>(
      query
    );

    return rows[0].count;
  }
}
