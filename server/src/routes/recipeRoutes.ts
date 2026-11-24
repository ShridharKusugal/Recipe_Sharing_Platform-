import { Router } from 'express';
import {
  getAllRecipes,
  getRecipeByIdOrSlug,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  toggleLike,
  toggleSave,
  getFeaturedRecipe,
  getTrendingRecipes,
  getCategories,
  uploadRecipeImage,
} from '../controllers/recipeController.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createRecipeSchema, updateRecipeSchema } from '../validators/recipeValidator.js';
import { upload } from '../middleware/upload.js';

const router = Router();

// Specialized endpoints before :id
router.get('/', optionalAuth, getAllRecipes);
router.get('/featured', optionalAuth, getFeaturedRecipe);
router.get('/trending', optionalAuth, getTrendingRecipes);
router.get('/categories', getCategories);
router.post('/upload', requireAuth, upload.single('image'), uploadRecipeImage);

// Create recipe
router.post('/', requireAuth, validateRequest(createRecipeSchema), createRecipe);

// Single recipe operations
router.get('/:id', optionalAuth, getRecipeByIdOrSlug);
router.put('/:id', requireAuth, validateRequest(updateRecipeSchema), updateRecipe);
router.delete('/:id', requireAuth, deleteRecipe);

// Like / Save routes
router.post('/:id/like', requireAuth, toggleLike);
router.delete('/:id/like', requireAuth, toggleLike);
router.post('/:id/save', requireAuth, toggleSave);
router.delete('/:id/save', requireAuth, toggleSave);

export default router;
