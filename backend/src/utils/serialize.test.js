const test = require('node:test');
const assert = require('node:assert/strict');
const {
  serializeOrder,
  serializeProduct,
  serializeProductWithOrder,
  calculateTotals,
} = require('./serialize');

const makeProduct = (overrides = {}) => ({
  id: 1,
  title: 'Монітор Dell P2422H',
  serialNumber: 'MN-1001',
  isNew: true,
  photo: null,
  type: 'Monitors',
  specification: '23.8", Full HD',
  guaranteeStart: '2026-05-10T00:00:00.000Z',
  guaranteeEnd: '2028-05-10T00:00:00.000Z',
  createdAt: '2026-05-10T09:00:00.000Z',
  prices: [
    { id: 1, value: '8200.00', currency: 'UAH', isDefault: true },
    { id: 2, value: 200, currency: 'USD', isDefault: false },
  ],
  ...overrides,
});

test('calculateTotals sums prices per currency across all products', () => {
  const products = [
    makeProduct({ id: 1 }),
    makeProduct({
      id: 2,
      prices: [
        { id: 3, value: 4920, currency: 'UAH', isDefault: true },
        { id: 4, value: 120, currency: 'USD', isDefault: false },
      ],
    }),
  ];

  assert.deepEqual(calculateTotals(products), { UAH: 13120, USD: 320 });
});

test('calculateTotals returns zeros for an order with no products', () => {
  assert.deepEqual(calculateTotals([]), { UAH: 0, USD: 0 });
});

test('serializeProduct converts Decimal-like price values into real numbers', () => {
  const result = serializeProduct(makeProduct());
  assert.equal(typeof result.prices[0].value, 'number');
  assert.equal(result.prices[0].value, 8200);
  assert.equal(result.prices[1].value, 200);
});

test('serializeProduct does not leak the orderId field', () => {
  const result = serializeProduct(makeProduct({ orderId: 42 }));
  assert.equal('orderId' in result, false);
});

test('serializeOrder nests serialized products and attaches computed totals', () => {
  const order = {
    id: 1,
    title: 'Прихід №1',
    description: null,
    createdAt: '2026-05-10T09:00:00.000Z',
    warehouseLat: 50.45,
    warehouseLng: 30.52,
    products: [makeProduct()],
  };

  const result = serializeOrder(order);
  assert.equal(result.products.length, 1);
  assert.deepEqual(result.totals, { UAH: 8200, USD: 200 });
});

test('serializeProductWithOrder attaches a trimmed order reference', () => {
  const product = makeProduct({
    order: { id: 7, title: 'Прихід №7', description: 'should not leak' },
  });

  const result = serializeProductWithOrder(product);
  assert.deepEqual(result.order, { id: 7, title: 'Прихід №7' });
  assert.equal(result.title, product.title);
});
