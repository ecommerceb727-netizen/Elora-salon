import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const DATA_FILE = path.join(DATA_DIR, 'salon-store.json');

interface BookingInquiryRecord {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: string;
  stylistId: string;
  stylistName: string;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  isFirstVisit: boolean;
  status: 'inquiry_pending_concierge';
  createdAt: string;
}

interface ContactInquiryRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

interface SalonStore {
  bookings: BookingInquiryRecord[];
  contacts: ContactInquiryRecord[];
  newsletter: NewsletterSubscriber[];
}

const DEFAULT_STORE: SalonStore = {
  bookings: [],
  contacts: [],
  newsletter: [],
};

function readStore(): SalonStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, {recursive: true});
    }
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf-8');
      return {...DEFAULT_STORE, bookings: [], contacts: [], newsletter: []};
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<SalonStore>;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
    };
  } catch {
    return {bookings: [], contacts: [], newsletter: []};
  }
}

function writeStore(store: SalonStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function makeRef(prefix: string): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${random}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const WEEKDAY_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:15 PM',
  '03:30 PM',
  '04:45 PM',
  '05:45 PM',
];

const SUNDAY_SLOTS = [
  '10:00 AM',
  '11:15 AM',
  '12:30 PM',
  '02:00 PM',
  '03:15 PM',
];

const PROMO_CODES: Record<string, {code: string; rate: number; label: string}> = {
  ELORA15: {code: 'ELORA15', rate: 0.15, label: '15% Welcome Offer'},
  BEVERLY10: {code: 'BEVERLY10', rate: 0.1, label: '10% Salon Courtesy'},
};

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      integrations: {
        bookingWebhookConfigured: Boolean(process.env.BOOKING_WEBHOOK_URL),
        stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
        googleMapsConfigured: Boolean(process.env.VITE_GOOGLE_MAPS_API_KEY),
      },
    });
  });

  app.get('/api/bookings/availability', (req: Request, res: Response) => {
    const dateStr = String(req.query.date || '').trim();
    const stylistId = String(req.query.stylistId || '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      res.status(400).json({error: 'Please choose a valid date in YYYY-MM-DD format.'});
      return;
    }

    const parsedDate = new Date(`${dateStr}T12:00:00`);
    const dayOfWeek = parsedDate.getDay();

    // Salon is closed on Mondays (dayOfWeek === 1)
    if (dayOfWeek === 1) {
      res.json({
        date: dateStr,
        closed: true,
        reason: 'Élora Beauty Lounge is closed on Mondays for private atelier education and rest.',
        slots: [],
      });
      return;
    }

    const baseSlots = dayOfWeek === 0 ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
    const store = readStore();
    const reservedSlots = new Set(
      store.bookings
        .filter((b) => b.date === dateStr && (!stylistId || stylistId === 'any' || b.stylistId === stylistId))
        .map((b) => b.timeSlot),
    );

    const slots = baseSlots.map((time) => ({
      time,
      available: !reservedSlots.has(time),
    }));

    res.json({
      date: dateStr,
      closed: false,
      slots,
    });
  });

  app.get('/api/bookings', (req: Request, res: Response) => {
    const email = String(req.query.email || '').trim().toLowerCase();
    const store = readStore();
    const items = email
      ? store.bookings.filter((b) => b.email.toLowerCase() === email)
      : store.bookings.slice(-10).reverse();
    res.json({bookings: items});
  });

  app.post('/api/bookings', (req: Request, res: Response) => {
    const {
      serviceId,
      serviceName,
      servicePrice,
      serviceDuration,
      stylistId,
      stylistName,
      date,
      timeSlot,
      fullName,
      email,
      phone,
      notes,
      isFirstVisit,
    } = req.body || {};

    if (!serviceId || !serviceName || !stylistId || !stylistName || !date || !timeSlot) {
      res.status(400).json({error: 'Please select a service, stylist, date, and preferred time slot.'});
      return;
    }
    if (!fullName || String(fullName).trim().length < 2) {
      res.status(400).json({error: 'Please enter your full name.'});
      return;
    }
    if (!email || !isValidEmail(String(email))) {
      res.status(400).json({error: 'Please provide a valid email address.'});
      return;
    }
    if (!phone || String(phone).replace(/\D/g, '').length < 7) {
      res.status(400).json({error: 'Please provide a valid US phone number.'});
      return;
    }

    const store = readStore();
    const conflict = store.bookings.find(
      (b) => b.date === String(date) && b.timeSlot === String(timeSlot) && b.stylistId === String(stylistId),
    );

    if (conflict) {
      res.status(409).json({
        error: 'This time slot has already been requested for the selected beauty expert. Please choose another time.',
      });
      return;
    }

    const record: BookingInquiryRecord = {
      id: crypto.randomUUID(),
      referenceCode: makeRef('ELR'),
      serviceId: String(serviceId),
      serviceName: String(serviceName),
      servicePrice: Number(servicePrice) || 0,
      serviceDuration: String(serviceDuration || ''),
      stylistId: String(stylistId),
      stylistName: String(stylistName),
      date: String(date),
      timeSlot: String(timeSlot),
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      notes: String(notes || '').trim(),
      isFirstVisit: Boolean(isFirstVisit),
      status: 'inquiry_pending_concierge',
      createdAt: new Date().toISOString(),
    };

    store.bookings.push(record);
    writeStore(store);

    res.status(201).json({
      booking: record,
      externalCalendarConnected: Boolean(process.env.BOOKING_WEBHOOK_URL),
      message:
        'Your appointment request has been recorded in our Beverly Hills concierge ledger. Because external calendar/email dispatch is not connected in this environment, our front desk team reviews and finalizes requests manually.',
    });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const {fullName, email, phone, subject, message} = req.body || {};

    if (!fullName || String(fullName).trim().length < 2) {
      res.status(400).json({error: 'Please provide your full name.'});
      return;
    }
    if (!email || !isValidEmail(String(email))) {
      res.status(400).json({error: 'Please provide a valid email address.'});
      return;
    }
    if (!subject || String(subject).trim().length < 2) {
      res.status(400).json({error: 'Please choose or enter a subject.'});
      return;
    }
    if (!message || String(message).trim().length < 10) {
      res.status(400).json({error: 'Please write a message of at least 10 characters.'});
      return;
    }

    const store = readStore();
    const inquiry: ContactInquiryRecord = {
      id: crypto.randomUUID(),
      referenceCode: makeRef('INQ'),
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone || '').trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };

    store.contacts.push(inquiry);
    writeStore(store);

    res.status(201).json({
      inquiry,
      smtpConfigured: false,
      message:
        'Your message was saved to the Élora Beauty Lounge client inbox. Direct automated email forwarding requires an SMTP provider configuration.',
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const {email} = req.body || {};
    if (!email || !isValidEmail(String(email))) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    const normalized = String(email).trim().toLowerCase();
    const store = readStore();
    const exists = store.newsletter.some((n) => n.email.toLowerCase() === normalized);
    if (!exists) {
      store.newsletter.push({email: normalized, subscribedAt: new Date().toISOString()});
      writeStore(store);
    }

    res.status(201).json({
      subscribed: true,
      alreadySubscribed: exists,
      welcomeCode: 'ELORA15',
      message: exists
        ? 'You are already subscribed to The Élora Edit. Enjoy 15% off with code ELORA15.'
        : 'Welcome to The Élora Edit. Use code ELORA15 at checkout for 15% off your first apothecary order.',
    });
  });

  app.post('/api/promo/validate', (req: Request, res: Response) => {
    const rawCode = String(req.body?.code || '').trim().toUpperCase();
    const promo = PROMO_CODES[rawCode];
    if (!promo) {
      res.status(404).json({valid: false, error: 'Discount code not recognized. Try ELORA15 for 15% off.'});
      return;
    }
    res.json({valid: true, promo});
  });

  app.post('/api/orders/checkout', (req: Request, res: Response) => {
    const {items, customer, promoCode} = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({error: 'Your shopping bag is currently empty.'});
      return;
    }
    if (
      !customer?.fullName ||
      !customer?.email ||
      !isValidEmail(String(customer.email)) ||
      !customer?.address ||
      !customer?.city ||
      !customer?.state ||
      !customer?.zip
    ) {
      res.status(400).json({error: 'Please complete all required shipping fields with a valid email.'});
      return;
    }

    const subtotal = items.reduce(
      (sum: number, item: {price?: number; quantity?: number}) =>
        sum + Math.max(0, Number(item.price) || 0) * Math.max(1, Number(item.quantity) || 1),
      0,
    );
    const promo = promoCode ? PROMO_CODES[String(promoCode).trim().toUpperCase()] : undefined;
    const discount = promo ? Number((subtotal * promo.rate).toFixed(2)) : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping = discountedSubtotal >= 150 || discountedSubtotal === 0 ? 0 : 12;
    const tax = Number((discountedSubtotal * 0.095).toFixed(2));
    const total = Number((discountedSubtotal + shipping + tax).toFixed(2));

    const stripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
    if (!stripeConfigured) {
      res.status(200).json({
        paymentConfigured: false,
        status: 'payment_configuration_required',
        draftReference: makeRef('DRF'),
        totals: {subtotal, discount, shipping, tax, total},
        message:
          'Stripe checkout is not configured yet. To accept live card payments, set STRIPE_SECRET_KEY in your environment variables. No charge was processed and no order was finalized.',
      });
      return;
    }

    // If STRIPE_SECRET_KEY is configured in production, integrate Stripe Checkout Session here.
    res.status(501).json({
      paymentConfigured: true,
      status: 'stripe_sdk_setup_needed',
      message: 'STRIPE_SECRET_KEY detected, but the Stripe SDK checkout session handler must be wired to your Stripe account price IDs.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const publicDir = path.resolve(__dirname, 'public');
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir));
    }
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Élora Beauty Lounge server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
