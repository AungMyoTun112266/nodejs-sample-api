const { Router } = require("express");
const { listTodos, createTodo } = require("../controllers/todos.controller");

const router = Router();

router.get("/", listTodos);
router.post("/", createTodo);

module.exports = router;
