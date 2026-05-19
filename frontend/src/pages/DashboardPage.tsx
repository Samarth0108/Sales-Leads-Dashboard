import { useEffect, useState } from 'react';
import { useLeadsStore } from '../store/leadsStore';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { StatsCards } from '../components/leads/StatsCards';
import { LeadFiltersBar } from '../components/leads/LeadFiltersBar';
import { LeadTable } from '../components/leads/LeadTable';
import { LeadDetailModal } from '../components/leads/LeadDetailModal';
import { DeleteConfirmModal } from '../components/leads/DeleteConfirmModal';
import { Modal } from '../components/ui/Modal';
import { LeadForm } from '../components/leads/LeadForm';
import { Pagination } from '../components/ui/Pagination';
import { EmptyState } from '../components/ui/EmptyState';
import { Lead, CreateLeadPayload, UpdateLeadPayload } from '../types';
import { getErrorMessage } from '../utils';
import toast from 'react-hot-toast';

export const DashboardPage = () => {
  const {
    leads,
    pagination,
    filters,
    stats,
    isLoading,
    isSubmitting,
    fetchLeads,
    fetchStats,
    createLead,
    updateLead,
    deleteLead,
    setFilters,
    resetFilters,
    exportCSV,
  } = useLeadsStore();

  // Modal state
  const [viewLead, setViewLead] = useState<Lead | null>(null);
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    fetchLeads();
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async (data: CreateLeadPayload | UpdateLeadPayload) => {
    try {
      await createLead(data as CreateLeadPayload);
      setShowCreateModal(false);
      toast.success('Lead created successfully!');
      fetchLeads();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleUpdate = async (data: CreateLeadPayload | UpdateLeadPayload) => {
    if (!editLead) return;
    try {
      await updateLead(editLead._id, data as UpdateLeadPayload);
      setEditLead(null);
      toast.success('Lead updated!');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deletingLead) return;
    try {
      await deleteLead(deletingLead._id);
      setDeletingLead(null);
      toast.success('Lead deleted.');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleExport = async () => {
    try {
      await exportCSV();
      toast.success('CSV exported successfully!');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
            Leads Dashboard
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">
            Manage and track your sales pipeline
          </p>
        </div>

        {/* Stats */}
        <StatsCards stats={stats} />

        {/* Filters */}
        <LeadFiltersBar
          filters={filters}
          onFilterChange={setFilters}
          onReset={resetFilters}
          onExport={handleExport}
          onAddLead={() => setShowCreateModal(true)}
        />

        {/* Table */}
        <div className="card overflow-hidden animate-fade-in">
          {!isLoading && leads.length === 0 ? (
            <EmptyState
              title="No leads found"
              description={
                filters.search || filters.status || filters.source
                  ? 'No leads match your current filters. Try adjusting them.'
                  : 'You haven\'t added any leads yet. Click "Add Lead" to get started.'
              }
              action={
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary"
                >
                  Add your first lead
                </button>
              }
            />
          ) : (
            <>
              <LeadTable
                leads={leads}
                isLoading={isLoading}
                onView={setViewLead}
                onEdit={setEditLead}
                onDelete={setDeletingLead}
              />
              {pagination && pagination.totalPages > 1 && (
                <Pagination
                  pagination={pagination}
                  onPageChange={(page) => setFilters({ ...filters, page })}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Create modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add New Lead"
      >
        <LeadForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateModal(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      {/* Edit modal */}
      <Modal
        isOpen={!!editLead}
        onClose={() => setEditLead(null)}
        title="Edit Lead"
      >
        <LeadForm
          lead={editLead ?? undefined}
          onSubmit={handleUpdate}
          onCancel={() => setEditLead(null)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      {/* View details modal */}
      <LeadDetailModal
        lead={viewLead}
        onClose={() => setViewLead(null)}
        onEdit={(lead) => {
          setViewLead(null);
          setEditLead(lead);
        }}
      />

      {/* Delete confirmation */}
      <DeleteConfirmModal
        lead={deletingLead}
        onClose={() => setDeletingLead(null)}
        onConfirm={handleDelete}
        isLoading={isSubmitting}
      />
    </DashboardLayout>
  );
};
