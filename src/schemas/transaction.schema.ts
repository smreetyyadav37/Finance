import { z } from 'zod';

export const createTransactionSchema = z.object({
  body: z.object({
    amount: z.number({ message: 'Amount is required' }).positive('Amount must be positive'),
    type: z.enum(['INCOME', 'EXPENSE'], { message: 'Type must be INCOME or EXPENSE' }),
    category: z.string({ message: 'Category is required' }).min(1),
    date: z.string({ message: 'Date is required' }).datetime('Invalid datetime format (use ISO 8601)'),
    notes: z.string().optional(),
  }),
});

export const updateTransactionSchema = z.object({
  body: z.object({
    amount: z.number().positive().optional(),
    type: z.enum(['INCOME', 'EXPENSE']).optional(),
    category: z.string().min(1).optional(),
    date: z.string().datetime().optional(),
    notes: z.string().optional(),
  }),
});