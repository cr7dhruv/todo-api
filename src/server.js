require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todos');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Todo API running' }));

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
(async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    // dev convenience: sync models (migrations recommended for prod)
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
})();
