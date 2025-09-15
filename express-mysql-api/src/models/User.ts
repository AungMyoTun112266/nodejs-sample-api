import { BaseModel } from "./BaseModel";

export class User extends BaseModel {
  public name: string;
  public email: string;
  public password?: string;
  public role: "admin" | "user";

  constructor(data?: Partial<User>) {
    super(data);
    this.name = data?.name || "";
    this.email = data?.email || "";
    this.password = data?.password;
    this.role = data?.role || "user";
  }

  public toJSON(): Omit<User, "password" | "toJSON"> {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}
