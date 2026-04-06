import { Router } from 'express';
import * as TransactionController from '../controllers/transaction.controller';
import { authenticate, requireRoles } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createTransactionSchema, updateTransactionSchema } from '../schemas/transaction.schema';

const router = Router();

// All transaction routes require authentication
router.use(authenticate);

// Viewers, Analysts, and Admins can read
router.get('/', requireRoles(['VIEWER', 'ANALYST', 'ADMIN']), TransactionController.getAll);

// Only Admins can modify data
router.post('/', requireRoles(['ADMIN']), validate(createTransactionSchema), TransactionController.create);
router.put('/:id', requireRoles(['ADMIN']), validate(updateTransactionSchema), TransactionController.update);
router.delete('/:id', requireRoles(['ADMIN']), TransactionController.remove);

export default router;