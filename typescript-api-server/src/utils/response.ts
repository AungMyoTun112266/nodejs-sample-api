import { Response } from "express";

export class ApiResponse {
  static success(
    res: Response,
    data?: any,
    message: string = "Success",
    count?: number,
    status: number = 200
  ) {
    const response: any = {
      success: true,
      message,
      data,
    };

    if (count !== undefined) {
      response.count = count;
    }

    return res.status(status).json(response);
  }

  static error(
    res: Response,
    message: string = "Internal Server Error",
    status: number = 500,
    data?: any
  ) {
    const response: any = {
      success: false,
      message,
    };

    if (data) {
      response.data = data;
    }

    return res.status(status).json(response);
  }
}
