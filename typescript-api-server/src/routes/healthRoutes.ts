import express, { Request, Response, Router } from "express";

const router: Router = express.Router();

router.get("/", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: "1.0.0",
  });
});

router.get("/detailed", (req: Request, res: Response) => {
  const memoryUsage = process.memoryUsage();

  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    system: {
      nodeVersion: process.version,
      platform: process.platform,
      architecture: process.arch,
      pid: process.pid,
    },
    memory: {
      rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
      heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
      external: `${Math.round(memoryUsage.external / 1024 / 1024)} MB`,
    },
    environment: process.env.NODE_ENV || "development",
  });
});

// GET /api/health/ready - Readiness probe
router.get("/ready", (req: Request, res: Response) => {
  // In a real application, you might check database connections,
  // external services, etc.
  const isReady = true;

  if (isReady) {
    res.json({
      status: "Ready",
      message: "Application is ready to serve traffic",
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(503).json({
      status: "Not Ready",
      message: "Application is not ready",
      timestamp: new Date().toISOString(),
    });
  }
});

// GET /api/health/live - Liveness probe
router.get("/live", (req: Request, res: Response) => {
  res.json({
    status: "Alive",
    message: "Application is alive",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export { router as healthRoutes };
