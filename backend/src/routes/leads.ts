import { Router } from 'express';
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  exportLeadsCSV,
  getLeadStats,
} from '../controllers/leadsController';
import { authenticate, authorize } from '../middleware/auth';
import {
  createLeadValidator,
  updateLeadValidator,
  leadFilterValidator,
} from '../validators';
import { validate } from '../middleware/validate';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/leads/stats
router.get('/stats', getLeadStats);

// GET /api/leads/export
router.get('/export', leadFilterValidator, validate, exportLeadsCSV);

// GET /api/leads
router.get('/', leadFilterValidator, validate, getLeads);

// GET /api/leads/:id
router.get('/:id', getLeadById);

// POST /api/leads - both admin and sales can create
router.post('/', createLeadValidator, validate, createLead);

// PUT /api/leads/:id
router.put('/:id', updateLeadValidator, validate, updateLead);

// DELETE /api/leads/:id - admin can delete any; sales only their own (enforced in controller)
router.delete('/:id', deleteLead);

export default router;
