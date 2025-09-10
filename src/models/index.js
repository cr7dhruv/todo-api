const sequelize = require('../config/db');
const User = require('./user');
const Todo = require('./todo');

// associations
User.hasMany(Todo, { foreignKey: 'userId', as: 'todos', onDelete: 'CASCADE' });
Todo.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = { sequelize, User, Todo };
