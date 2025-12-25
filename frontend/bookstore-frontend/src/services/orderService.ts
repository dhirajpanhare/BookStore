import api from './api';

export interface OrderItem {
  id: number;
  bookId: number;
  bookTitle: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  shippingAddress: string;
  orderItems: OrderItem[];
}

export interface CreateOrderItem {
  bookId: number;
  quantity: number;
}

export interface CreateOrderData {
  shippingAddress: string;
  orderItems: CreateOrderItem[];
}

export const orderService = {
  createOrder: async (data: CreateOrderData): Promise<Order> => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  getOrders: async (): Promise<Order[]> => {
    const response = await api.get('/orders');
    return response.data;
  },

  getOrderById: async (id: number): Promise<Order> => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
};
