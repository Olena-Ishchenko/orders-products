require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');

const authRouter = require('./routes/auth');
const ordersRouter = require('./routes/orders');
const productsRouter = require('./routes/products');
const attachSocket = require('./socket');
const corsOrigin = require('./lib/corsOrigin');

const app = express();

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/products', productsRouter);

app.use((error, req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

const httpServer = http.createServer(app);
attachSocket(httpServer);

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
