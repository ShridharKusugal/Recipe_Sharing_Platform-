import { Router } from 'express';
import {
  getUserProfile,
  getMyRecipes,
  getMySavedRecipes,
  toggleFollowUser,
} from '../controllers/userController.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';

const router = Router();

// /api/users/me/*
router.get('/me/recipes', requireAuth, getMyRecipes);
router.get('/me/saved', requireAuth, getMySavedRecipes);

// /api/users/:username
router.get('/:username', optionalAuth, getUserProfile);
router.post('/:username/follow', requireAuth, toggleFollowUser);
router.delete('/:username/follow', requireAuth, toggleFollowUser);

export default router;
