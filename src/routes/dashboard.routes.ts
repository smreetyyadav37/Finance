import { Router } from 'express';
import { getSummary } from '../controllers/dashboard.controller';
import { authenticate, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

// Dashboard data is highly sensitive. Require auth, and only allow ANALYST and ADMIN.
// Viewers might have a different route later, but for now, we lock it down.
router.use(authenticate);

router.get('/summary', requireRoles(['ANALYST', 'ADMIN']), getSummary);

export default router;