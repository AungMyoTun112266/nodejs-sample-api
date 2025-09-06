let nextId = 1;
const todos = [{ id: nextId++, title: "Learn Express", done: false }];

exports.listTodos = (req, res) => {
  res.json({ data: todos });
};

exports.createTodo = (req, res, next) => {
  try {
    const { title } = req.body;
    if (typeof title !== "string" || !title.trim()) {
      const err = new Error("`title` is required (string).");
      err.status = 400;
      throw err;
    }
    const todo = { id: nextId++, title: title.trim(), done: false };
    todos.push(todo);
    res.status(201).json({ data: todo });
  } catch (err) {
    next(err);
  }
};
