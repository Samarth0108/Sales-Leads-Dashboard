import api from './axios';
import {
  Lead,
  LeadFilters,
  LeadStats,
  PaginatedResponse,
  ApiResponse,
  CreateLeadPayload,
  UpdateLeadPayload,
} from '../types';

export const leadsApi = {
  getLeads: async (
    filters: LeadFilters = {}
  ): Promise<PaginatedResponse<Lead>> => {
    const params = new URLSearchParams();
    if (filters.page) params.set('page', String(filters.page));
    if (filters.status) params.set('status', filters.status);
    if (filters.source) params.set('source', filters.source);
    if (filters.search) params.set('search', filters.search);
    if (filters.sort) params.set('sort', filters.sort);

    const res = await api.get<PaginatedResponse<Lead>>(
      `/leads?${params.toString()}`
    );
    return res.data;
  },

  getLeadById: async (id: string): Promise<Lead> => {
    const res = await api.get<ApiResponse<Lead>>(`/leads/${id}`);
    return res.data.data!;
  },

  createLead: async (payload: CreateLeadPayload): Promise<Lead> => {
    const res = await api.post<ApiResponse<Lead>>('/leads', payload);
    return res.data.data!;
  },

  updateLead: async (id: string, payload: UpdateLeadPayload): Promise<Lead> => {
    const res = await api.put<ApiResponse<Lead>>(`/leads/${id}`, payload);
    return res.data.data!;
  },

  deleteLead: async (id: string): Promise<void> => {
    await api.delete(`/leads/${id}`);
  },

  getStats: async (): Promise<LeadStats> => {
    const res = await api.get<ApiResponse<LeadStats>>('/leads/stats');
    return res.data.data!;
  },

  exportCSV: async (filters: LeadFilters = {}): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters.status) params.set('status', filters.status);
    if (filters.source) params.set('source', filters.source);
    if (filters.search) params.set('search', filters.search);
    if (filters.sort) params.set('sort', filters.sort);

    const res = await api.get(`/leads/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return res.data as Blob;
  },
};
