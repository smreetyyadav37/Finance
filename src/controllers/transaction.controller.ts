import { Request, Response } from 'express';
import * as TransactionService from '../services/transaction.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id; // Guaranteed by authMiddleware
    const transaction = await TransactionService.createTransaction(req.body, userId);
    res.status(201).json({ success: true, data: transaction });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const getAll = async (req: Request, res: Response) => {
  try {
    const result = await TransactionService.getTransactions(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string; // Explicitly tell TS this is a string
    const transaction = await TransactionService.updateTransaction(id, req.body);
    res.status(200).json({ success: true, data: transaction });
  } catch (error: any) {
    res.status(404).json({ success: false, error: error.message });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string; // Explicitly tell TS this is a string
    await TransactionService.deleteTransaction(id);
    res.status(200).json({ success: true, message: 'Transaction deleted successfully' });
  } catch (error: any) {
    res.status(404).json({ success: false, error: error.message });
  }
};