const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const { frontendOrigins } = require('./config/env');

const app = express();

const resolveCorsOrigins = () => {
  if (!frontendOrigins || frontendOrigins === '*') {
    return '*';
  }
  return frontendOrigins.split(',').map((origin) => origin.trim());
};

app.use(
  cors({
    origin: resolveCorsOrigins(),
  })
);
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1', routes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use(errorHandler);

module.exports = app;
