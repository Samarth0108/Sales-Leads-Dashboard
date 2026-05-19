import { create } from 'zustand';
import { Lead, LeadFilters, Pagination, LeadStats, CreateLeadPayload, UpdateLeadPayload } from '../types';
import { leadsApi } from '../api/leads';

interface LeadsStore {
  leads: Lead[];
  selectedLead: Lead | null;
  pagination: Pagination | null;
  filters: LeadFilters;
  stats: LeadStats | null;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;

  fetchLeads: (filters?: LeadFilters) => Promise<void>;
  fetchStats: () => Promise<void>;
  createLead: (payload: CreateLeadPayload) => Promise<void>;
  updateLead: (id: string, payload: UpdateLeadPayload) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  setSelectedLead: (lead: Lead | null) => void;
  setFilters: (filters: Partial<LeadFilters>) => void;
  resetFilters: () => void;
  exportCSV: () => Promise<void>;
}

const defaultFilters: LeadFilters = {
  page: 1,
  sort: 'latest',
  status: '',
  source: '',
  search: '',
};

export const useLeadsStore = create<LeadsStore>((set, get) => ({
  leads: [],
  selectedLead: null,
  pagination: null,
  filters: defaultFilters,
  stats: null,
  isLoading: false,
  isSubmitting: false,
  error: null,

  fetchLeads: async (filters) => {
    const currentFilters = filters ?? get().filters;
    set({ isLoading: true, error: null });
    try {
      // Clean empty filter values
      const cleanFilters: LeadFilters = Object.fromEntries(
        Object.entries(currentFilters).filter(([, v]) => v !== '' && v !== undefined)
      ) as LeadFilters;

      const response = await leadsApi.getLeads(cleanFilters);
      set({ leads: response.data, pagination: response.pagination, filters: currentFilters });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch leads';
      set({ error: message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchStats: async () => {
    try {
      const stats = await leadsApi.getStats();
      set({ stats });
    } catch {
      // Non-critical, fail silently
    }
  },

  createLead: async (payload) => {
    set({ isSubmitting: true });
    try {
      const lead = await leadsApi.createLead(payload);
      set((state) => ({ leads: [lead, ...state.leads] }));
      await get().fetchStats();
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateLead: async (id, payload) => {
    set({ isSubmitting: true });
    try {
      const updated = await leadsApi.updateLead(id, payload);
      set((state) => ({
        leads: state.leads.map((l) => (l._id === id ? updated : l)),
        selectedLead: state.selectedLead?._id === id ? updated : state.selectedLead,
      }));
      await get().fetchStats();
    } finally {
      set({ isSubmitting: false });
    }
  },

  deleteLead: async (id) => {
    set({ isSubmitting: true });
    try {
      await leadsApi.deleteLead(id);
      set((state) => ({
        leads: state.leads.filter((l) => l._id !== id),
        selectedLead: state.selectedLead?._id === id ? null : state.selectedLead,
      }));
      await get().fetchStats();
    } finally {
      set({ isSubmitting: false });
    }
  },

  setSelectedLead: (lead) => set({ selectedLead: lead }),

  setFilters: (newFilters) => {
    const updated = { ...get().filters, ...newFilters, page: 1 };
    set({ filters: updated });
    get().fetchLeads(updated);
  },

  resetFilters: () => {
    set({ filters: defaultFilters });
    get().fetchLeads(defaultFilters);
  },

  exportCSV: async () => {
    const { status, source, search, sort } = get().filters;
    const blob = await leadsApi.exportCSV({ status, source, search, sort });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },
}));
