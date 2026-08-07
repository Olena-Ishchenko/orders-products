const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const USD_TO_UAH_RATE = 41;

const price = (usd) => [
  { value: usd * USD_TO_UAH_RATE, currency: 'UAH', isDefault: true },
  { value: usd, currency: 'USD', isDefault: false },
];

const orders = [
  {
    title: 'Прихід №1 — Офісна техніка',
    description: 'Постачання техніки для нового офісу',
    createdAt: new Date('2026-05-10T09:00:00Z'),
    warehouseLat: 50.4501,
    warehouseLng: 30.5234,
    products: [
      {
        title: 'Монітор Dell P2422H',
        serialNumber: 'MN-1001',
        isNew: true,
        type: 'Monitors',
        specification: '23.8", Full HD, IPS',
        guaranteeStart: new Date('2026-05-10'),
        guaranteeEnd: new Date('2028-05-10'),
        prices: price(200),
      },
      {
        title: 'Ноутбук Lenovo ThinkPad E15',
        serialNumber: 'LP-2001',
        isNew: true,
        type: 'Laptops',
        specification: 'Intel i5, 16GB RAM, 512GB SSD',
        guaranteeStart: new Date('2026-05-10'),
        guaranteeEnd: new Date('2029-05-10'),
        prices: price(800),
      },
      {
        title: 'Клавіатура Logitech K380',
        serialNumber: 'PR-3001',
        isNew: true,
        type: 'Peripherals',
        specification: 'Bluetooth, компактна',
        guaranteeStart: new Date('2026-05-10'),
        guaranteeEnd: new Date('2027-05-10'),
        prices: price(30),
      },
    ],
  },
  {
    title: 'Прихід №2 — Меблі для опен-спейсу',
    description: 'Меблювання робочих місць',
    createdAt: new Date('2026-06-02T11:30:00Z'),
    warehouseLat: 50.4547,
    warehouseLng: 30.5238,
    products: [
      {
        title: 'Стіл офісний Prestige',
        serialNumber: 'FR-4001',
        isNew: true,
        type: 'Furniture',
        specification: '140x70 см, ЛДСП',
        guaranteeStart: new Date('2026-06-02'),
        guaranteeEnd: new Date('2031-06-02'),
        prices: price(120),
      },
      {
        title: 'Крісло ергономічне ErgoChair',
        serialNumber: 'FR-4002',
        isNew: true,
        type: 'Furniture',
        specification: 'Сітчаста спинка, регулювання висоти',
        guaranteeStart: new Date('2026-06-02'),
        guaranteeEnd: new Date('2029-06-02'),
        prices: price(150),
      },
    ],
  },
  {
    title: 'Прихід №3 — Периферія та аксесуари',
    description: 'Дозамовлення периферії',
    createdAt: new Date('2026-06-20T14:15:00Z'),
    warehouseLat: 50.42,
    warehouseLng: 30.503,
    products: [
      {
        title: 'Миша Logitech MX Master 3',
        serialNumber: 'PR-3002',
        isNew: true,
        type: 'Peripherals',
        specification: 'Бездротова, ергономічна',
        guaranteeStart: new Date('2026-06-20'),
        guaranteeEnd: new Date('2027-06-20'),
        prices: price(90),
      },
      {
        title: 'Монітор LG UltraWide 29',
        serialNumber: 'MN-1002',
        isNew: true,
        type: 'Monitors',
        specification: '29", UltraWide, IPS',
        guaranteeStart: new Date('2026-06-20'),
        guaranteeEnd: new Date('2028-06-20'),
        prices: price(300),
      },
      {
        title: 'Веб-камера Logitech C920',
        serialNumber: 'PR-3003',
        isNew: false,
        type: 'Peripherals',
        specification: 'Full HD 1080p',
        guaranteeStart: new Date('2026-06-20'),
        guaranteeEnd: new Date('2027-01-20'),
        prices: price(60),
      },
    ],
  },
  {
    title: 'Прихід №4 — Ноутбуки для розробників',
    description: 'Оновлення парку техніки команди розробки',
    createdAt: new Date('2026-07-15T08:45:00Z'),
    warehouseLat: 50.465,
    warehouseLng: 30.605,
    products: [
      {
        title: 'Ноутбук MacBook Pro 14',
        serialNumber: 'LP-2002',
        isNew: true,
        type: 'Laptops',
        specification: 'M3 Pro, 18GB RAM, 512GB SSD',
        guaranteeStart: new Date('2026-07-15'),
        guaranteeEnd: new Date('2029-07-15'),
        prices: price(2000),
      },
      {
        title: 'Ноутбук Dell XPS 15',
        serialNumber: 'LP-2003',
        isNew: true,
        type: 'Laptops',
        specification: 'Intel i7, 32GB RAM, 1TB SSD',
        guaranteeStart: new Date('2026-07-15'),
        guaranteeEnd: new Date('2029-07-15'),
        prices: price(1500),
      },
    ],
  },
];

async function main() {
  // Seeding wipes all data first, so re-running it on every container
  // restart would destroy registered users and any changes made through
  // the app. Only seed an empty database.
  const existingOrderCount = await prisma.order.count();
  if (existingOrderCount > 0) {
    console.log('Database already has data, skipping seed.');
    return;
  }

  await prisma.productPrice.deleteMany();
  await prisma.product.deleteMany();
  await prisma.order.deleteMany();
  await prisma.user.deleteMany();

  for (const order of orders) {
    const { products, ...orderData } = order;
    await prisma.order.create({
      data: {
        ...orderData,
        products: {
          create: products.map(({ prices, ...productData }) => ({
            ...productData,
            prices: { create: prices },
          })),
        },
      },
    });
  }

  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin12345', 10);
  await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      passwordHash,
    },
  });

  console.log(`Seeded ${orders.length} orders and 1 admin user.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
