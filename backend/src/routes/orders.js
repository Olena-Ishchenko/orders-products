const { Router } = require('express');
const prisma = require('../lib/prisma');
const { serializeOrder } = require('../utils/serialize');
const asyncHandler = require('../utils/asyncHandler');
const requireAuth = require('../middleware/auth');
const { parseId } = require('../utils/validate');

const router = Router();

const ORDER_INCLUDE = {
  products: {
    include: { prices: true },
    orderBy: { id: 'asc' },
  },
};

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: ORDER_INCLUDE,
    });
    res.json(orders.map(serializeOrder));
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid order id' });
    }
    const order = await prisma.order.findUnique({
      where: { id },
      include: ORDER_INCLUDE,
    });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(serializeOrder(order));
  }),
);

router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid order id' });
    }
    try {
      await prisma.order.delete({ where: { id } });
      res.status(204).end();
    } catch (error) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Order not found' });
      }
      throw error;
    }
  }),
);

module.exports = router;
