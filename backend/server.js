// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const authRoutes = require('./routes/authRoutes');
// const app = express();
// const sequelize = require('./config/db');

// sequelize.authenticate()
//   .then(() => console.log('Database connected'))
//   .catch(err => console.log(err));

// app.use(cors());
// app.use(express.json());
// const taskRoutes = require('./routes/taskRoutes');

// app.use('/api/tasks', taskRoutes);

// app.get('/', (req, res) => {
//   res.send('API is running...');
// });
// app.use('/api/auth', authRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// ✅ Import from models (important for associations + sync)
const { sequelize } = require('./models');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

// ✅ Connect DB + Sync tables + Start server
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database connected & tables synced');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection error:', err);
  });