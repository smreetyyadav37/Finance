import { Request, Response } from 'express';
import * as DashboardService from '../services/dashboard.service';

export const getSummary = async (req: Request, res: Response) => {
  try {
    const summary = await DashboardService.getDashboardSummary();
    res.status(200).json({ success: true, data: summary });
  } catch (error: any) {
    res.status(500).json({ success: false, error: 'Failed to fetch dashboard summary' });
  }
};