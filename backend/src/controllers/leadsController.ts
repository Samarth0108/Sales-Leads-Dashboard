import { Response } from 'express';
import Lead from '../models/Lead';
import { AuthRequest, LeadFilterQuery, CreateLeadBody, UpdateLeadBody } from '../types';
import { sendSuccess, sendError, sendPaginated } from '../utils/response';
import { convertToCSV } from '../utils/csvExport';
import { FilterQuery } from 'mongoose';
import { ILeadDocument } from '../models/Lead';

const RECORDS_PER_PAGE = 10;

export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      page = '1',
      limit = String(RECORDS_PER_PAGE),
      status,
      source,
      search,
      sort = 'latest',
    } = req.query as LeadFilterQuery;

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    // Build filter query
    const filter: FilterQuery<ILeadDocument> = {};

    // Role-based: sales users only see their own leads
    if (req.user?.role === 'sales') {
      filter.createdBy = req.user.id;
    }

    if (status) filter.status = status;
    if (source) filter.source = source;

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: searchRegex },
        { email: searchRegex },
      ];
    }

    const sortOrder = sort === 'oldest' ? 1 : -1;

    const [leads, totalRecords] = await Promise.all([
      Lead.find(filter)
        .sort({ createdAt: sortOrder })
        .skip(skip)
        .limit(limitNum)
        .populate('createdBy', 'name email'),
      Lead.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalRecords / limitNum);

    sendPaginated(res, 'Leads fetched successfully', leads, {
      currentPage: pageNum,
      totalPages,
      totalRecords,
      limit: limitNum,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch leads';
    sendError(res, message, 500);
  }
};

export const getLeadById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');
    
    if (!lead) {
      sendError(res, 'Lead not found', 404);
      return;
    }

    // Sales users can only view their own leads
    if (req.user?.role === 'sales' && lead.createdBy.toString() !== req.user.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    sendSuccess(res, 'Lead fetched successfully', lead);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch lead';
    sendError(res, message, 500);
  }
};

export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const body = req.body as CreateLeadBody;
    
    const lead = await Lead.create({
      ...body,
      createdBy: req.user?.id,
    });

    sendSuccess(res, 'Lead created successfully', lead, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create lead';
    sendError(res, message, 500);
  }
};

export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      sendError(res, 'Lead not found', 404);
      return;
    }

    // Sales users can only update their own leads
    if (req.user?.role === 'sales' && lead.createdBy.toString() !== req.user.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    const body = req.body as UpdateLeadBody;
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: body },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    sendSuccess(res, 'Lead updated successfully', updatedLead);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update lead';
    sendError(res, message, 500);
  }
};

export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      sendError(res, 'Lead not found', 404);
      return;
    }

    // Sales users can only delete their own leads; admin can delete any
    if (req.user?.role === 'sales' && lead.createdBy.toString() !== req.user.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    await Lead.findByIdAndDelete(req.params.id);
    sendSuccess(res, 'Lead deleted successfully');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete lead';
    sendError(res, message, 500);
  }
};

export const exportLeadsCSV = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, source, search, sort = 'latest' } = req.query as LeadFilterQuery;

    const filter: FilterQuery<ILeadDocument> = {};

    if (req.user?.role === 'sales') {
      filter.createdBy = req.user.id;
    }

    if (status) filter.status = status;
    if (source) filter.source = source;

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const sortOrder = sort === 'oldest' ? 1 : -1;
    const leads = await Lead.find(filter).sort({ createdAt: sortOrder });

    const csv = convertToCSV(leads);
    const filename = `leads-export-${new Date().toISOString().split('T')[0]}.csv`;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(csv);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to export leads';
    sendError(res, message, 500);
  }
};

export const getLeadStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const matchFilter: FilterQuery<ILeadDocument> = {};
    
    if (req.user?.role === 'sales') {
      matchFilter.createdBy = req.user.id;
    }

    const stats = await Lead.aggregate([
      { $match: matchFilter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const sourceStats = await Lead.aggregate([
      { $match: matchFilter },
      {
        $group: {
          _id: '$source',
          count: { $sum: 1 },
        },
      },
    ]);

    const totalLeads = await Lead.countDocuments(matchFilter);

    const formattedStats = {
      total: totalLeads,
      byStatus: stats.reduce((acc: Record<string, number>, s) => {
        acc[s._id as string] = s.count as number;
        return acc;
      }, {}),
      bySource: sourceStats.reduce((acc: Record<string, number>, s) => {
        acc[s._id as string] = s.count as number;
        return acc;
      }, {}),
    };

    sendSuccess(res, 'Stats fetched successfully', formattedStats);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch stats';
    sendError(res, message, 500);
  }
};
