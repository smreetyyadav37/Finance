import { Router } from 'express';
import * as UserController from '../controllers/user.controller';
import { authenticate, requireRoles } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema } from '../schemas/user.schema';

const router = Router();

// ONLY Admins can manage users
router.use(authenticate, requireRoles(['ADMIN']));

router.post('/', validate(createUserSchema), UserController.create);
router.get('/', UserController.getAll);

export default router;