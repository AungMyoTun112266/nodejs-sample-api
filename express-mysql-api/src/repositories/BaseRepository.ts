import { Pool, RowDataPacket, ResultSetHeader } from "mysql2/promise";
import { PaginationOptions } from "../types";

export abstract class BaseRepository {
  constructor(protected db: Pool) {}

  protected buildPaginationQuery(
    baseQuery: string,
    options?: PaginationOptions
  ): { query: string; offset: number; limit: number } {
    let query = baseQuery;
    const limit = options?.limit || 10;
    const offset = options?.page ? (options.page - 1) * limit : 0;

    if (options?.sortBy) {
      const sortOrder = options.sortOrder || "ASC";
      query += ` ORDER BY ${options.sortBy} ${sortOrder}`;
    }

    query += ` LIMIT ${limit} OFFSET ${offset}`;

    return { query, offset, limit };
  }

  protected async executeQuery<T extends RowDataPacket>(
    query: string,
    params: any[] = []
  ): Promise<T[]> {
    const [rows] = await this.db.execute<T[]>(query, params);
    return rows;
  }

  protected async executeUpdate(
    query: string,
    params: any[] = []
  ): Promise<ResultSetHeader> {
    const [result] = await this.db.execute<ResultSetHeader>(query, params);
    return result;
  }
}
