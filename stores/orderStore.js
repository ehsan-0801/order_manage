// Order Store - Manages orders state and operations
import { create } from 'zustand';
import { mockOrders } from '@/lib/mockData';
import { ORDER_STATUSES } from '@/lib/constants';

export const useOrderStore = create((set, get) => ({
  orders: mockOrders,
  filters: {
    search: '',
    status: '',
    courier: '',
    dateRange: null,
  },
  draftOrder: null,

  // Get filtered orders
  getFilteredOrders: () => {
    const { orders, filters } = get();
    return orders.filter((order) => {
      const matchesSearch =
        !filters.search ||
        order.id.toLowerCase().includes(filters.search.toLowerCase()) ||
        order.customerName.toLowerCase().includes(filters.search.toLowerCase()) ||
        order.phone.includes(filters.search);

      const matchesStatus = !filters.status || order.status === filters.status;
      const matchesCourier = !filters.courier || order.courier === filters.courier;

      return matchesSearch && matchesStatus && matchesCourier;
    });
  },

  // Set filters
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  // Reset filters
  resetFilters: () =>
    set({
      filters: {
        search: '',
        status: '',
        courier: '',
        dateRange: null,
      },
    }),

  // Get order by ID
  getOrderById: (id) => {
    const { orders } = get();
    return orders.find((order) => order.id === id);
  },

  // Create new order
  createOrder: (orderData) =>
    set((state) => {
      const newOrder = {
        ...orderData,
        id: `ORD-${String(state.orders.length + 1).padStart(3, '0')}`,
        status: ORDER_STATUSES.PENDING,
        courier: null,
        trackingId: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return { orders: [...state.orders, newOrder], draftOrder: null };
    }),

  // Update order
  updateOrder: (id, updates) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id
          ? { ...order, ...updates, updatedAt: new Date().toISOString() }
          : order
      ),
    })),

  // Delete order
  deleteOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((order) => order.id !== id),
    })),

  // Dispatch order to courier
  dispatchOrder: (id, courierData) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id
          ? {
              ...order,
              status: ORDER_STATUSES.DISPATCHED,
              courier: courierData.courier,
              trackingId: courierData.trackingId,
              updatedAt: new Date().toISOString(),
            }
          : order
      ),
    })),

  // Save draft order
  saveDraft: (orderData) => set({ draftOrder: orderData }),

  // Clear draft
  clearDraft: () => set({ draftOrder: null }),

  // Get statistics
  getStats: () => {
    const { orders } = get();
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = new Date().toISOString().slice(0, 7);

    return {
      total: orders.length,
      today: orders.filter((o) => o.createdAt.startsWith(today)).length,
      thisMonth: orders.filter((o) => o.createdAt.startsWith(thisMonth)).length,
      pending: orders.filter((o) => o.status === ORDER_STATUSES.PENDING).length,
      delivered: orders.filter((o) => o.status === ORDER_STATUSES.DELIVERED).length,
      returned: orders.filter((o) => o.status === ORDER_STATUSES.RETURNED).length,
    };
  },
}));
