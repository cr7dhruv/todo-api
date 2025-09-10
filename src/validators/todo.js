const Joi = require('joi');

const createTodoSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  description: Joi.string().allow('', null),
  dueDate: Joi.date().optional(),
  completed: Joi.boolean().optional()
});

const updateTodoSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional(),
  description: Joi.string().allow('', null).optional(),
  dueDate: Joi.date().optional(),
  completed: Joi.boolean().optional()
});

module.exports = { createTodoSchema, updateTodoSchema };
