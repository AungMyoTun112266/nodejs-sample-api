import express, { Request, Response, Router } from "express";

const router: Router = express.Router();

// Mock user data
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "user" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", role: "user" },
];

// GET /api/users - Get all users
router.get("/", (req: Request, res: Response) => {
  res.json({
    success: true,
    data: users,
    count: users.length,
  });
});

// GET /api/users/:id - Get user by ID
router.get("/:id", (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  return res.json({
    success: true,
    data: user,
  });
});

// POST /api/users - Create new user
router.post("/", (req: Request, res: Response) => {
  const { name, email, role } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required",
    });
  }

  const newUser: User = {
    id: users.length + 1,
    name,
    email,
    role: role || "user",
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

// PUT /api/users/:id - Update user
router.put("/:id", (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return; // Ensure the function exits after sending a response
  }

  const { name, email, role } = req.body;
  users[userIndex] = { ...users[userIndex], name, email, role };

  res.json({
    success: true,
    message: "User updated successfully",
    data: users[userIndex],
  });
});

// DELETE /api/users/:id - Delete user
router.delete("/:id", (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  return res.json({
    success: true,
    message: "User deleted successfully",
    data: deletedUser,
  });
});

export { router as userRoutes };
