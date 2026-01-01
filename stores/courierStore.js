// Courier Store - Manages courier accounts state and operations
import { create } from 'zustand';
import { mockCourierAccounts } from '@/lib/mockData';

export const useCourierStore = create((set, get) => ({
  courierAccounts: mockCourierAccounts,

  // Get all courier accounts
  getAllAccounts: () => get().courierAccounts,

  // Get active courier accounts
  getActiveAccounts: () => {
    const { courierAccounts } = get();
    return courierAccounts.filter((account) => account.isActive);
  },

  // Get accounts by courier service
  getAccountsByCourier: (courier) => {
    const { courierAccounts } = get();
    return courierAccounts.filter((account) => account.courier === courier);
  },

  // Get account by ID
  getAccountById: (id) => {
    const { courierAccounts } = get();
    return courierAccounts.find((account) => account.id === id);
  },

  // Create new courier account
  createAccount: (accountData) =>
    set((state) => {
      const newAccount = {
        ...accountData,
        id: `CA-${String(state.courierAccounts.length + 1).padStart(3, '0')}`,
        createdAt: new Date().toISOString(),
      };
      return { courierAccounts: [...state.courierAccounts, newAccount] };
    }),

  // Update courier account
  updateAccount: (id, updates) =>
    set((state) => ({
      courierAccounts: state.courierAccounts.map((account) =>
        account.id === id ? { ...account, ...updates } : account
      ),
    })),

  // Toggle account status
  toggleAccountStatus: (id) =>
    set((state) => ({
      courierAccounts: state.courierAccounts.map((account) =>
        account.id === id ? { ...account, isActive: !account.isActive } : account
      ),
    })),

  // Delete courier account
  deleteAccount: (id) =>
    set((state) => ({
      courierAccounts: state.courierAccounts.filter((account) => account.id !== id),
    })),
}));
