import { Router } from 'express';
import { subscribe } from '../controllers/newsletterController.js';
import { validateRequest } from '../middleware/validate.js';
import { newsletterSchema } from '../validators/commentValidator.js';

const router = Router();

router.post('/subscribe', validateRequest(newsletterSchema), subscribe);

export default router;
