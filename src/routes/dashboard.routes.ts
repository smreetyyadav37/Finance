import { Router } from 'express';
import { getSummary } from '../controllers/dashboard.controller';
import { authenticate, requireRoles } from '../middlewares/auth.middleware';

const router = Router();
router.use(authenticate);

router.get('/summary', requireRoles(['ANALYST', 'ADMIN']), getSummary);

export default router;