const { Router } = require('express');
const prisma = require('../lib/prisma');
const { serializeProductWithOrder } = require('../utils/serialize');
const asyncHandler = require('../utils/asyncHandler');
const requireAuth = require('../middleware/auth');
const { parseId } = require('../utils/validate');

const router = Router();

const PRODUCT_INCLUDE = {
  prices: true,
  order: { select: { id: true, title: true } },
};

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { type } = req.query;
    const products = await prisma.product.findMany({
      where: type ? { type: String(type) } : undefined,
      include: PRODUCT_INCLUDE,
      orderBy: { id: 'asc' },
    });
    res.json(products.map(serializeProductWithOrder));
  }),
);

router.get(
  '/types',
  asyncHandler(async (req, res) => {
    const rows = await prisma.product.findMany({
      distinct: ['type'],
      select: { type: true },
      orderBy: { type: 'asc' },
    });
    res.json(rows.map((row) => row.type));
  }),
);

router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ error: 'Invalid product id' });
    }
    try {
      await prisma.product.delete({ where: { id } });
      res.status(204).end();
    } catch (error) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Product not found' });
      }
      throw error;
    }
  }),
);

module.exports = router;
