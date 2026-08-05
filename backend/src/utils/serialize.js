const serializePrice = (price) => ({
  id: price.id,
  value: Number(price.value),
  currency: price.currency,
  isDefault: price.isDefault,
});

const calculateTotals = (products) => {
  const totals = { UAH: 0, USD: 0 };
  for (const product of products) {
    for (const price of product.prices) {
      totals[price.currency] += Number(price.value);
    }
  }
  return totals;
};

const serializeProduct = (product) => ({
  id: product.id,
  title: product.title,
  serialNumber: product.serialNumber,
  isNew: product.isNew,
  photo: product.photo,
  type: product.type,
  specification: product.specification,
  guaranteeStart: product.guaranteeStart,
  guaranteeEnd: product.guaranteeEnd,
  createdAt: product.createdAt,
  prices: product.prices.map(serializePrice),
});

const serializeOrder = (order) => ({
  id: order.id,
  title: order.title,
  description: order.description,
  createdAt: order.createdAt,
  warehouseLat: order.warehouseLat,
  warehouseLng: order.warehouseLng,
  products: order.products.map(serializeProduct),
  totals: calculateTotals(order.products),
});

const serializeProductWithOrder = (product) => ({
  ...serializeProduct(product),
  order: { id: product.order.id, title: product.order.title },
});

module.exports = { serializeOrder, serializeProduct, serializeProductWithOrder, calculateTotals };
