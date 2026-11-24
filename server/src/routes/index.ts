import { Router } from 'express';
import authRoutes from './authRoutes.js';
import recipeRoutes from './recipeRoutes.js';
import commentRoutes from './commentRoutes.js';
import userRoutes from './userRoutes.js';
import newsletterRoutes from './newsletterRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/recipes', recipeRoutes);
router.use('/', commentRoutes);
router.use('/users', userRoutes);
router.use('/newsletter', newsletterRoutes);

export default router;
