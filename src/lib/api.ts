const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4001/api/v1').replace(/\/$/, '');

export type StoreProduct = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  unit: 'kg' | 'g' | 'litre' | 'ml' | 'piece';
  stock: number;
  unitPrices?: { unit: 'kg' | 'litre'; price: number }[];
  packSizes?: { label: string; quantity: number; unit: string; price: number }[];
};

export type DeliveryAddress = {
  fullName: string; phone: string; line1: string; line2: string;
  landmark: string; city: string; district: string; state: string; pincode: string;
};

export type CustomerSession = { token: string; customer: { id: string; name: string; mobile: string } };
export type CustomerOrder = { _id: string; orderNumber: string; createdAt: string; orderStatus: string; paymentMethod: string; paymentStatus: string; total: number; items: { name: string; quantity: number; unit: string; lineTotal: number }[] };

function token() { return localStorage.getItem('sln-customer-token') || ''; }
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');
  if (token()) headers.set('Authorization', `Bearer ${token()}`);
  const response = await fetch(`${API_URL}${path}`, { ...init, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || `Request failed (${response.status})`);
  return (body.data ?? body) as T;
}

export async function getProducts(): Promise<StoreProduct[]> {
  const products = await request<Record<string, unknown>[]>('/products');
  return products.map((p) => ({
    _id: String(p._id), name: String(p.name || ''), description: String(p.description || ''),
    category: String(p.category || 'Products'), price: Number(p.price || 0),
    image: String(p.imageUrl || ''), unit: (p.unit || 'piece') as StoreProduct['unit'],
    stock: Number(p.stockQuantity ?? 0),
    unitPrices: Array.isArray(p.unitPrices) ? p.unitPrices as StoreProduct['unitPrices'] : [],
    packSizes: Array.isArray(p.packSizes) ? p.packSizes as StoreProduct['packSizes'] : [],
  }));
}

export async function requestCustomerOtp(mobile: string, name: string) {
  return request<{ mobile: string; message: string }>('/customers/otp/request', {
    method: 'POST', body: JSON.stringify({ mobile, name }),
  });
}

export async function verifyCustomerOtp(mobile: string, otp: string, name: string): Promise<CustomerSession> {
  const session = await request<CustomerSession>('/customers/otp/verify', {
    method: 'POST', body: JSON.stringify({ mobile, otp, name }),
  });
  localStorage.setItem('sln-customer-token', session.token);
  localStorage.setItem('sln-customer-profile', JSON.stringify(session.customer));
  return session;
}

export type DeliveryCheck = { serviceable: boolean; rateConfigured?: boolean; deliveryCharge?: number; freeDeliveryAbove?: number; courierName?: string; message?: string; estimatedDays?: number };
export async function checkDeliveryLocation(city: string, district: string, state: string, orderValue: number): Promise<DeliveryCheck> {
  const q = new URLSearchParams({ city, district, state, orderValue: String(orderValue) });
  return request<DeliveryCheck>(`/delivery/check?${q.toString()}`);
}


export async function createStoreOrder(input: {
  items: { productId: string; quantity: number; unit: string }[];
  address: DeliveryAddress;
  notes: string;
  referralCode?: string;
  source?: 'website';
}) {
  return request<{ order: { _id: string; orderNumber: string; orderStatus: string; subtotal: number; deliveryCharge: number; total: number; items: { name: string; quantity: number; unit: string; lineTotal: number }[] }; requiresAdminQuote: boolean; pricingMode: string }>('/orders', {
    method: 'POST', body: JSON.stringify(input),
  });
}


export async function getCustomerProfile() {
  return request<{ id: string; name: string; mobile: string; email?: string }>('/customers/me');
}
export async function getMyOrders() {
  return request<{ orders: CustomerOrder[] }>('/orders/mine');
}
export function logoutCustomer() {
  localStorage.removeItem('sln-customer-token');
  localStorage.removeItem('sln-customer-profile');
}
export function getSavedCustomer() {
  try { return JSON.parse(localStorage.getItem('sln-customer-profile') || 'null') as { id: string; name: string; mobile: string } | null; }
  catch { return null; }
}


export type CustomerQuote = {
  _id: string; orderNumber: string; orderStatus: string; quote: { status: string; message?: string; calculationMode?: string };
  subtotal: number; deliveryCharge: number; discount: number; total: number; paymentStatus: string;
  paymentMethod: string; availableRewardBalance: number; rewardCreditApplied?: number;
};
export async function getCustomerQuote(orderNumber: string, phone: string) {
  return request<CustomerQuote>(`/orders/quote?orderNumber=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`);
}
export async function confirmCustomerQuote(orderNumber: string, paymentMethod: 'razorpay' | 'cod') {
  return request<{ order: { _id: string; orderNumber: string }; payment: null | { keyId: string; orderId: string; amount: number; currency: string }; payable: number }>('/orders/confirm-quote', {
    method: 'POST', body: JSON.stringify({ orderNumber, paymentMethod, useRewardCredit: false }),
  });
}
export async function verifyStorePayment(input: { orderId: string; razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }) {
  return request<{ paymentStatus: string; orderStatus: string }>('/orders/verify-payment', { method: 'POST', body: JSON.stringify(input) });
}

export async function retryStorePayment(orderId: string) {
  return request<{ keyId: string; orderId: string; amount: number; currency: string; slnOrderId: string }>('/orders/retry-payment', {
    method: 'POST', body: JSON.stringify({ orderId }),
  });
}
