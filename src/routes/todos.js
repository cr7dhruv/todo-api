const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { createTodoSchema, updateTodoSchema } = require('../validators/todo');
const todoController = require('../controllers/todoController');

router.use(auth); // protect all todo routes
router.get('/', todoController.getTodos);
router.post('/', validate(createTodoSchema), todoController.createTodo);
router.get('/:id', todoController.getTodo);
router.put('/:id', validate(updateTodoSchema), todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
