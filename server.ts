import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'restaurant-store.json');

interface ReservationRecord {
  id: string;
  confirmationCode: string;
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
  status: 'confirmed';
  createdAt: string;
}

interface OrderItemRecord {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: 'pickup' | 'delivery';
  deliveryAddress: string;
  notes: string;
  items: OrderItemRecord[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: 'received';
  createdAt: string;
}

interface StoreData {
  reservations: ReservationRecord[];
  orders: OrderRecord[];
}

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = { reservations: [], orders: [] };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return { reservations: [], orders: [] };
  }
}

function saveStore(store: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

function generateCode(prefix: string): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${token}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'maison-aurelia-api' });
  });

  app.post('/api/reservations', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const date = typeof body.date === 'string' ? body.date.trim() : '';
    const time = typeof body.time === 'string' ? body.time.trim() : '';
    const guests = typeof body.guests === 'string' ? body.guests.trim() : '';
    const specialRequests =
      typeof body.specialRequests === 'string' ? body.specialRequests.trim().slice(0, 600) : '';

    if (fullName.length < 2 || fullName.length > 100) {
      res.status(400).json({ error: 'Please enter your full name (2-100 characters).' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid contact phone number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.status(400).json({ error: 'Please choose a valid reservation date.' });
      return;
    }
    if (!time) {
      res.status(400).json({ error: 'Please select a preferred seating time.' });
      return;
    }
    if (!guests) {
      res.status(400).json({ error: 'Please specify the number of guests.' });
      return;
    }

    const store = ensureStore();
    const record: ReservationRecord = {
      id: crypto.randomUUID(),
      confirmationCode: generateCode('AUR'),
      fullName,
      phone,
      email,
      date,
      time,
      guests,
      specialRequests,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    store.reservations.unshift(record);
    saveStore(store);

    res.status(201).json({ reservation: record });
  });

  app.get('/api/reservations/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim().toUpperCase();
    if (!code) {
      res.status(400).json({ error: 'Confirmation code is required.' });
      return;
    }
    const store = ensureStore();
    const match = store.reservations.find((r) => r.confirmationCode.toUpperCase() === code);
    if (!match) {
      res.status(404).json({ error: 'No reservation found matching that confirmation code.' });
      return;
    }
    res.json({ reservation: match });
  });

  app.post('/api/orders', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const customerName =
      typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const fulfillmentType =
      body.fulfillmentType === 'delivery' ? 'delivery' : 'pickup';
    const deliveryAddress =
      typeof body.deliveryAddress === 'string' ? body.deliveryAddress.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 500) : '';
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (customerName.length < 2 || customerName.length > 100) {
      res.status(400).json({ error: 'Please provide your full name for the order.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (fulfillmentType === 'delivery' && deliveryAddress.length < 6) {
      res.status(400).json({ error: 'Please provide a complete delivery address.' });
      return;
    }
    if (rawItems.length === 0) {
      res.status(400).json({ error: 'Your cart is empty.' });
      return;
    }

    const sanitizedItems: OrderItemRecord[] = [];
    for (const entry of rawItems) {
      if (!entry || typeof entry !== 'object') continue;
      const itemObj = entry as Record<string, unknown>;
      const id = typeof itemObj.id === 'string' ? itemObj.id.trim() : '';
      const name = typeof itemObj.name === 'string' ? itemObj.name.trim() : '';
      const price = Number(itemObj.price);
      const quantity = Math.floor(Number(itemObj.quantity));
      if (id && name && Number.isFinite(price) && price > 0 && quantity > 0 && quantity <= 50) {
        sanitizedItems.push({ id, name, price, quantity });
      }
    }

    if (sanitizedItems.length === 0) {
      res.status(400).json({ error: 'Invalid order items submitted.' });
      return;
    }

    const subtotal = Number(
      sanitizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
    );
    const tax = Number((subtotal * 0.08).toFixed(2));
    const deliveryFee = fulfillmentType === 'delivery' ? (subtotal >= 120 ? 0 : 8) : 0;
    const total = Number((subtotal + tax + deliveryFee).toFixed(2));

    const store = ensureStore();
    const order: OrderRecord = {
      id: crypto.randomUUID(),
      orderNumber: generateCode('ORD'),
      customerName,
      phone,
      email,
      fulfillmentType,
      deliveryAddress: fulfillmentType === 'delivery' ? deliveryAddress : 'Pickup at Maison Aurelia',
      notes,
      items: sanitizedItems,
      subtotal,
      tax,
      deliveryFee,
      total,
      status: 'received',
      createdAt: new Date().toISOString(),
    };

    store.orders.unshift(order);
    saveStore(store);

    res.status(201).json({ order });
  });

  app.get('/api/orders/:orderNumber', (req: Request, res: Response) => {
    const orderNumber = String(req.params.orderNumber || '').trim().toUpperCase();
    const store = ensureStore();
    const order = store.orders.find((o) => o.orderNumber.toUpperCase() === orderNumber);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ order });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Maison Aurelia server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
