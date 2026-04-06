import { Router } from 'express';
import { login } from '../controllers/auth.controller';
import { loginLimiter } from '../middlewares/rateLimiter.middleware';

const router = Router();

router.post('/login', login);

export default router;