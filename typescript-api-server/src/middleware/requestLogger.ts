import { Request, Response, NextFunction } from "express";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();

  console.log(`📥 ${req.method} ${req.url} - ${new Date().toISOString()}`);

  const originalEnd = res.end;
  res.end = function (...args: any[]) {
    const duration = Date.now() - startTime;
    const statusColor =
      res.statusCode >= 400 ? "🔴" : res.statusCode >= 300 ? "🟡" : "🟢";

    console.log(
      `📤 ${req.method} ${req.url} - ${res.statusCode} ${statusColor} - ${duration}ms`
    );

    return originalEnd.apply(
      this,
      args as [
        chunk: any,
        encoding: BufferEncoding,
        cb?: (() => void) | undefined
      ]
    );
  };

  next();
};
