/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  name: string;
  price: number;
  color: string;
  size: string;
  sku: string;
  imageUrl: string;
}

export interface OrderItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  store: string;
  items: OrderItem[];
}

export interface Child {
  id: string;
  name: string;
  gender: 'Fille' | 'Garçon';
  relation: string;
  birthDate: string;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  type: string;
  staffName?: string;
  badge?: string;
  status?: string;
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phonePrefix: string;
  address: string;
  zipCode: string;
  city: string;
  region: string;
  country: string;
  fidelityId: string;
  points: number;
  pointsExpDate: string;
  fidelityCheques: number;
  fidelityChequesValue: number;
  newsletterEmail: boolean;
  newsletterSms: boolean;
  deliveryAddress: string;
  orders: Order[];
  children: Child[];
  appointments: Appointment[];
}
