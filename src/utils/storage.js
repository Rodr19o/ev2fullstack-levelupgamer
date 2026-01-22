import { products } from "../data/products";
import { users } from "../data/users";
import { categories } from "../data/categories";
import { orders } from "../data/orders";

const PRODUCTS_KEY = "levelup_products";
const CART_KEY = "levelup_cart";
const USERS_KEY = "levelup_users";
const CATEGORIES_KEY = "levelup_categories";
const ORDERS_KEY = "levelup_orders";
const SESSION_KEY = "levelup_session";

export function initStorage() {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }
  if (!localStorage.getItem(CART_KEY)) {
    localStorage.setItem(CART_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  if (!localStorage.getItem(CATEGORIES_KEY)) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  }
  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
}

// SAFE PARSE
function safeParse(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    if (!data || data === "undefined") return fallback;
    return JSON.parse(data);
  } catch {
    return fallback;
  }
}

// PRODUCTS
export function getProducts() {
  const list = safeParse(PRODUCTS_KEY, products);
  if (!Array.isArray(list)) return products;
  return list;
}

export function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

// CART
export function getCart() {
  const cart = safeParse(CART_KEY, []);
  return Array.isArray(cart) ? cart : [];
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function clearCart() {
  localStorage.setItem(CART_KEY, JSON.stringify([]));
}

// USERS / SESSION
export function getUsers() {
  const list = safeParse(USERS_KEY, users);
  return Array.isArray(list) ? list : users;
}

export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getSession() {
  return safeParse(SESSION_KEY, null);
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// CATEGORIES
export function getCategories() {
  const list = safeParse(CATEGORIES_KEY, categories);
  return Array.isArray(list) ? list : categories;
}

// ORDERS
export function getOrders() {
  const list = safeParse(ORDERS_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function saveOrders(list) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}
