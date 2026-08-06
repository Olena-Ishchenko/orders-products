import type ukMessages from './uk';

const en: typeof ukMessages = {
  nav: {
    orders: 'Orders',
    groups: 'Groups',
    products: 'Products',
    users: 'Users',
    settings: 'Settings',
    login: 'Log in',
    logout: 'Log out',
  },
  header: {
    search: 'Search',
  },
  topMenu: {
    online: 'online',
  },
  common: {
    loading: 'Loading…',
  },
  orders: {
    title: 'Orders',
    productsLabel: 'Products',
    productsCount: '{count} products',
    deleteOrderTitle: 'Delete order',
    deleteOrderQuestion: 'Are you sure you want to delete this order?',
    deleteProductTitle: 'Delete product',
    deleteProductQuestion: 'Are you sure you want to delete this product?',
    warehouseTitle: 'Warehouse location',
  },
  products: {
    title: 'Products',
    typeLabel: 'Type:',
    allTypes: 'All types',
    guaranteeFrom: 'from',
    guaranteeTo: 'to',
    conditionNew: 'New',
    conditionUsed: 'Used',
    chartTitle: 'Products by type',
    chartEmpty: 'No data',
    types: {
      Monitors: 'Monitors',
      Laptops: 'Laptops',
      Peripherals: 'Peripherals',
      Furniture: 'Furniture',
    },
  },
  modal: {
    cancel: 'Cancel',
    confirm: 'Delete',
  },
  auth: {
    loginTitle: 'Log in',
    registerTitle: 'Register',
    email: 'Email',
    password: 'Password',
    loginButton: 'Log in',
    registerButton: 'Register',
    switchToRegister: "Don't have an account? Register",
    switchToLogin: 'Already have an account? Log in',
  },
};

export default en;
