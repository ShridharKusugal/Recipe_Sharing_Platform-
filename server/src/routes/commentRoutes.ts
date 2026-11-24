import { Router } from 'express';
import { getRecipeComments, addComment, deleteComment } from '../controllers/commentController.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { commentSchema } from '../validators/commentValidator.js';

const router = Router();

router.get('/recipes/:id/comments', optionalAuth, getRecipeComments);
router.post('/recipes/:id/comments', requireAuth, validateRequest(commentSchema), addComment);
router.delete('/comments/:commentId', requireAuth, deleteComment);

export default router;
