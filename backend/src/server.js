require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const expensesRouter = require('./routes/expenses');

const app = express();

const allowedOrigins = ['http://localhost:3000', process.env.FRONTEND_URL]
  .filter(Boolean)
  .map((url) => url.replace(/\/+$/, ''));

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Personal Expense Tracker API is running' });
});

app.use('/api/expenses', expensesRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

module.exports = app;
