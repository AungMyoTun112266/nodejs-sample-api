const { Router } = require("express");
const todosRouter = require("./todos.routes");

const router = Router();

router.get("/health", (req, res) => res.json({ ok: true }));

router.use("/api/v1/todos", todosRouter);

module.exports = router;
