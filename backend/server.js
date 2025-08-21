require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const sequelize = require('./config/database');
const app = express();
const PORT = process.env.PORT || 5000;

// Helmet will set security related HTTP headers to imporve the application security
app.use(helmet());
// I'm setting CORS to only accept requests from the frontend
app.use(cors({ origin: process.env.FRONT_END_URL || "http://localhost:5173" }));
// This is needed for express to be able to parse JSON
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/loans', require('./routes/loans'));

app.get('/', (req, res) => {
  res.json({ message: 'Loan Management API Server' });
});

const startServer = async () => {
  try {
    // Testing the database connection
    await sequelize.authenticate();
    console.log('Connected to database');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Could not connect to database:', error);
    process.exit(1);
  }
};

startServer();