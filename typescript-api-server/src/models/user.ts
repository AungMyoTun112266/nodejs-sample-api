import { db } from "../config/database";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: "admin" | "user";
  created_at?: Date;
  updated_at?: Date;
}

export class UserModel {
  static async findAll(): Promise<User[]> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY created_at DESC"
    );
    return rows as User[];
  }

  static async findById(id: number): Promise<User | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?",
      [id]
    );
    return rows.length > 0 ? (rows[0] as User) : null;
  }

  static async findByEmail(email: string): Promise<User | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT id, name, email, password, role, created_at, updated_at FROM users WHERE email = ?",
      [email]
    );
    return rows.length > 0 ? (rows[0] as User) : null;
  }

  static async create(
    userData: Omit<User, "id" | "created_at" | "updated_at">
  ): Promise<User> {
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [userData.name, userData.email, userData.password, userData.role]
    );

    const newUser = await this.findById(result.insertId);
    if (!newUser) {
      throw new Error("Failed to create user");
    }
    return newUser;
  }

  static async update(
    id: number,
    userData: Partial<User>
  ): Promise<User | null> {
    const fields = Object.keys(userData).filter((key) => key !== "id");
    const values = fields.map((field) => userData[field as keyof User]);
    const setClause = fields.map((field) => `${field} = ?`).join(", ");

    if (fields.length === 0) {
      return this.findById(id);
    }

    await db.execute(`UPDATE users SET ${setClause} WHERE id = ?`, [
      ...values,
      id,
    ]);

    return this.findById(id);
  }

  static async delete(id: number): Promise<boolean> {
    const [result] = await db.execute<ResultSetHeader>(
      "DELETE FROM users WHERE id = ?",
      [id]
    );
    return result.affectedRows > 0;
  }
}
