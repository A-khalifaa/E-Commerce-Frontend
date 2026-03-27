export type TOrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface IOrderItem {
  product: string;
  quantity: number;
}

export interface IShippingAddress {
  fullName: string;
  phone: string;
  city: string;
  addressLine: string;
}

export interface ICreateOrderPayload {
  items: IOrderItem[];
  shippingAddress: IShippingAddress;
}

export interface IOrder {
  _id: string;
  user: string | { name: string; email: string };
  subtotal: number;
  shippingFee: number;
  total: number;
  status: TOrderStatus;
  /** Backend stores `cash_on_delivery` only. */
  paymentMethod?: 'cash_on_delivery' | string;
  createdAt: string;
}

export interface IOrderRes {
  message: string;
  data: IOrder;
}

export interface IOrdersRes {
  message: string;
  data: IOrder[];
}
