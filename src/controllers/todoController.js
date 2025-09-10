const { Todo } = require('../models');

const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.findAll({ where: { userId: req.user.id }, order: [['createdAt','DESC']] });
    res.json({ status: 'success', data: todos });
  } catch (err) { next(err); }
};

const getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ where: { id: req.params.id, userId: req.user.id }});
    if (!todo) return res.status(404).json({ status:'fail', message:'Todo not found' });
    res.json({ status:'success', data: todo });
  } catch (err) { next(err); }
};

const createTodo = async (req, res, next) => {
  try {
    const payload = req.validated;
    const todo = await Todo.create({ ...payload, userId: req.user.id });
    res.status(201).json({ status: 'success', data: todo });
  } catch (err) { next(err); }
};

const updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!todo) return res.status(404).json({ status:'fail', message:'Todo not found' });
    await todo.update(req.validated);
    res.json({ status: 'success', data: todo });
  } catch (err) { next(err); }
};

const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!todo) return res.status(404).json({ status:'fail', message:'Todo not found' });
    await todo.destroy();
    res.json({ status: 'success', message: 'Deleted' });
  } catch (err) { next(err); }
};

module.exports = { getTodos, getTodo, createTodo, updateTodo, deleteTodo };
