require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const docs = require('./routes/docs');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/docs', docs);

app.get('/', (req,res)=> res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
(async () => {
  await sequelize.sync({ alter: true });
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})();

app.use(errorHandler);
