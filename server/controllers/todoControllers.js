const todoModel = require("../models/todoModel");

const listTodos = (req, res) => {
  res.status(200).json(todoModel.list());
};

const findTodo = (req, res) => {
  const id = Number(req.params.id);
  const todo = todoModel.find(id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.status(200).json(todo);
};

const createTodo = (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ message: "Task is required" });
  const newTodo = todoModel.create(task);
  res.status(201).json(newTodo);
};

const updateTodo = (req, res) => {
  const id = Number(req.params.id);
  const updated = todoModel.update(id, req.body);
  if (!updated) return res.status(404).json({ message: "Todo not found" });
  res.status(200).json(updated);
};

const deleteTodo = (req, res) => {
  const id = Number(req.params.id);
  const deleted = todoModel.destroy(id);
  if (!deleted) return res.status(404).json({ message: "Todo not found" });
  res.status(204).send();
};

module.exports = { listTodos, findTodo, createTodo, updateTodo, deleteTodo };
