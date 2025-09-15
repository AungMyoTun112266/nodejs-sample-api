import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { connectDB, db } from "./config/database";
import { ApiResponse } from "./utils/response";
import { createDIContainer } from "./utils/diContainer";
import { createUserRoutes } from "./routes/userRoutes";

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  ApiResponse.success(
    res,
    { status: "OK", timestamp: new Date().toISOString() },
    "Server is running"
  );
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    // Create DI container
    const container = createDIContainer(db);

    // Setup routes with injected dependencies
    app.use("/api/users", createUserRoutes(container.userController));

    // 404 handler (must be after routes)
    // app.use("*", (req: Request, res: Response) => {
    //   ApiResponse.error(res, `Route ${req.originalUrl} not found`, 404);
    // });

    // Global error handler
    app.use((error: any, req: Request, res: Response, next: any) => {
      console.error("Global error:", error);
      ApiResponse.error(res, "Something went wrong!", 500);
    });

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📚 Health check: http://localhost:${PORT}/health`);
      console.log(`👥 Users API: http://localhost:${PORT}/api/users`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;
