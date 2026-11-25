import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { Recipe } from '../models/Recipe.js';
import { User } from '../models/User.js';
import { AuthRequest } from '../types/index.js';
import { createSlug } from '../utils/slugify.js';
import { handleImageUpload } from '../middleware/upload.js';

export const getAllRecipes = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      search,
      category,
      cuisine,
      difficulty,
      dietary,
      maxTime,
      sort = 'newest',
      page = 1,
      limit = 12,
    } = req.query;

    const filter: any = { published: true };

    // Search query
    if (search && typeof search === 'string' && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { cuisine: regex },
        { category: regex },
        { 'ingredients.name': regex },
      ];
    }

    // Category filter
    if (category && typeof category === 'string' && category !== 'All') {
      const catLower = category.trim().toLowerCase();
      let categoryCondition: any;

      if (catLower === 'vegan') {
        categoryCondition = {
          $or: [
            { category: new RegExp('^vegan$', 'i') },
            { dietaryTags: { $in: [new RegExp('^vegan$', 'i')] } },
          ],
        };
      } else if (catLower === 'vegetarian') {
        categoryCondition = {
          $or: [
            { category: new RegExp('^vegetarian$', 'i') },
            { dietaryTags: { $in: [new RegExp('^vegetarian$', 'i')] } },
          ],
        };
      } else if (catLower === 'healthy') {
        categoryCondition = {
          $or: [
            { category: new RegExp('^healthy$', 'i') },
            { dietaryTags: { $in: [new RegExp('^healthy$', 'i')] } },
          ],
        };
      } else if (catLower === 'quick meals' || catLower === 'quick-meals') {
        categoryCondition = {
          $or: [
            { category: new RegExp('^quick meals$', 'i') },
            { totalTime: { $lte: 30 } },
          ],
        };
      } else {
        categoryCondition = { category: new RegExp(`^${category}$`, 'i') };
      }

      if (categoryCondition.$or) {
        if (!filter.$and) filter.$and = [];
        filter.$and.push(categoryCondition);
      } else {
        filter.category = categoryCondition.category;
      }
    }

    // Cuisine filter
    if (cuisine && typeof cuisine === 'string' && cuisine !== 'All') {
      filter.cuisine = new RegExp(`^${cuisine}$`, 'i');
    }

    // Difficulty filter
    if (difficulty && typeof difficulty === 'string' && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }

    // Max cooking time filter (prepTime + cookTime = totalTime)
    if (maxTime && !isNaN(Number(maxTime))) {
      filter.totalTime = { $lte: Number(maxTime) };
    }

    // Dietary tags
    if (dietary) {
      const dietaryArray = Array.isArray(dietary) ? dietary : [dietary];
      filter.dietaryTags = { $in: dietaryArray };
    }

    // Sorting
    let sortOption: any = { createdAt: -1 };
    if (sort === 'newest') {
      sortOption = { createdAt: -1 };
    } else if (sort === 'quickest') {
      sortOption = { totalTime: 1 };
    } else if (sort === 'alphabetical') {
      sortOption = { title: 1 };
    } else if (sort === 'popular' || sort === 'likes') {
      sortOption = { 'likes.length': -1, createdAt: -1 };
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    let query = Recipe.find(filter)
      .populate('creator', 'name username avatar bio')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    // If sorting by likes count, we use aggregation or sort in memory if needed
    let recipes;
    if (sort === 'popular' || sort === 'likes') {
      recipes = await Recipe.aggregate([
        { $match: filter },
        {
          $addFields: {
            likesCount: { $size: { $ifNull: ['$likes', []] } },
          },
        },
        { $sort: { likesCount: -1, createdAt: -1 } },
        { $skip: skip },
        { $limit: limitNum },
        {
          $lookup: {
            from: 'users',
            localField: 'creator',
            foreignField: '_id',
            as: 'creator',
          },
        },
        { $unwind: '$creator' },
        {
          $project: {
            'creator.passwordHash': 0,
            'creator.email': 0,
          },
        },
      ]);
    } else {
      recipes = await query.exec();
    }

    const total = await Recipe.countDocuments(filter);

    // Attach isLiked and isSaved if user is authenticated
    const currentUserId = req.user?.id;
    const formattedRecipes = recipes.map((r: any) => {
      const obj = r.toObject ? r.toObject() : r;
      const likesList = obj.likes || [];
      const savesList = obj.saves || [];
      return {
        ...obj,
        likesCount: likesList.length,
        savesCount: savesList.length,
        isLiked: currentUserId ? likesList.some((id: any) => id.toString() === currentUserId) : false,
        isSaved: currentUserId ? savesList.some((id: any) => id.toString() === currentUserId) : false,
      };
    });

    res.status(200).json({
      success: true,
      count: formattedRecipes.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      recipes: formattedRecipes,
    });
  } catch (error) {
    next(error);
  }
};

export const getRecipeByIdOrSlug = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    const query = isObjectId ? { _id: id } : { slug: id };

    const recipe = await Recipe.findOne(query).populate('creator', 'name username avatar bio location');

    if (!recipe) {
      res.status(404).json({
        success: false,
        message: 'Recipe not found',
      });
      return;
    }

    const currentUserId = req.user?.id;
    const obj = recipe.toObject();

    // Related recipes (same category or cuisine, excluding this one)
    const related = await Recipe.find({
      _id: { $ne: recipe._id },
      $or: [{ category: recipe.category }, { cuisine: recipe.cuisine }],
      published: true,
    })
      .limit(4)
      .populate('creator', 'name username avatar')
      .select('title slug coverImage category cuisine difficulty totalTime likes');

    res.status(200).json({
      success: true,
      recipe: {
        ...obj,
        likesCount: obj.likes.length,
        savesCount: obj.saves.length,
        isLiked: currentUserId ? obj.likes.some((uid: any) => uid.toString() === currentUserId) : false,
        isSaved: currentUserId ? obj.saves.some((uid: any) => uid.toString() === currentUserId) : false,
      },
      related: related.map((r) => ({
        ...r.toObject(),
        likesCount: r.likes.length,
      })),
    });
  } catch (error) {
    next(error);
  }
};

export const createRecipe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const {
      title,
      description,
      coverImage,
      category,
      cuisine,
      difficulty,
      prepTime,
      cookTime,
      servings,
      ingredients,
      instructions,
      dietaryTags,
      published = true,
    } = req.body;

    const totalTime = Number(prepTime) + Number(cookTime);
    const slug = createSlug(title);

    const recipe = await Recipe.create({
      title,
      slug,
      description,
      coverImage,
      creator: req.user.id,
      category,
      cuisine,
      difficulty,
      prepTime,
      cookTime,
      totalTime,
      servings,
      ingredients,
      instructions,
      dietaryTags: dietaryTags || [],
      published,
      likes: [],
      saves: [],
    });

    const populated = await Recipe.findById(recipe._id).populate('creator', 'name username avatar bio');

    res.status(201).json({
      success: true,
      message: 'Recipe published successfully',
      recipe: populated,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRecipe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      res.status(404).json({ success: false, message: 'Recipe not found' });
      return;
    }

    if (recipe.creator.toString() !== req.user.id) {
      res.status(403).json({ success: false, message: 'You are not authorized to update this recipe' });
      return;
    }

    const updates = { ...req.body };
    if (updates.prepTime !== undefined || updates.cookTime !== undefined) {
      const p = updates.prepTime !== undefined ? Number(updates.prepTime) : recipe.prepTime;
      const c = updates.cookTime !== undefined ? Number(updates.cookTime) : recipe.cookTime;
      updates.totalTime = p + c;
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, updates, { new: true }).populate(
      'creator',
      'name username avatar bio'
    );

    res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      recipe: updatedRecipe,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteRecipe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params;
    const recipe = await Recipe.findById(id);

    if (!recipe) {
      res.status(404).json({ success: false, message: 'Recipe not found' });
      return;
    }

    if (recipe.creator.toString() !== req.user.id) {
      res.status(403).json({ success: false, message: 'You are not authorized to delete this recipe' });
      return;
    }

    await Recipe.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const toggleLike = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Please sign in to like recipes' });
      return;
    }

    const { id } = req.params;
    const userId = req.user.id;

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      res.status(404).json({ success: false, message: 'Recipe not found' });
      return;
    }

    const hasLiked = recipe.likes.some((uid) => uid.toString() === userId);

    if (hasLiked) {
      // Unlike
      await Recipe.findByIdAndUpdate(id, { $pull: { likes: userId } });
      const updated = await Recipe.findById(id).select('likes');
      res.status(200).json({
        success: true,
        isLiked: false,
        likesCount: updated?.likes.length || 0,
      });
    } else {
      // Like
      await Recipe.findByIdAndUpdate(id, { $addToSet: { likes: userId } });
      const updated = await Recipe.findById(id).select('likes');
      res.status(200).json({
        success: true,
        isLiked: true,
        likesCount: updated?.likes.length || 0,
      });
    }
  } catch (error) {
    next(error);
  }
};

export const toggleSave = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Please sign in to save recipes' });
      return;
    }

    const { id } = req.params;
    const userId = req.user.id;

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      res.status(404).json({ success: false, message: 'Recipe not found' });
      return;
    }

    const hasSaved = recipe.saves.some((uid) => uid.toString() === userId);

    if (hasSaved) {
      await Recipe.findByIdAndUpdate(id, { $pull: { saves: userId } });
      const updated = await Recipe.findById(id).select('saves');
      res.status(200).json({
        success: true,
        isSaved: false,
        savesCount: updated?.saves.length || 0,
      });
    } else {
      await Recipe.findByIdAndUpdate(id, { $addToSet: { saves: userId } });
      const updated = await Recipe.findById(id).select('saves');
      res.status(200).json({
        success: true,
        isSaved: true,
        savesCount: updated?.saves.length || 0,
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getFeaturedRecipe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Pick the most liked recipe or one with high engagement
    const featured = await Recipe.findOne({ published: true })
      .sort({ 'likes.length': -1, createdAt: -1 })
      .populate('creator', 'name username avatar bio');

    if (!featured) {
      res.status(404).json({ success: false, message: 'No recipes found' });
      return;
    }

    const currentUserId = req.user?.id;
    const obj = featured.toObject();

    res.status(200).json({
      success: true,
      recipe: {
        ...obj,
        likesCount: obj.likes.length,
        savesCount: obj.saves.length,
        isLiked: currentUserId ? obj.likes.some((uid: any) => uid.toString() === currentUserId) : false,
        isSaved: currentUserId ? obj.saves.some((uid: any) => uid.toString() === currentUserId) : false,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getTrendingRecipes = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const limit = Number(req.query.limit) || 8;
    const currentUserId = req.user?.id;

    const recipes = await Recipe.aggregate([
      { $match: { published: true } },
      {
        $addFields: {
          likesCount: { $size: { $ifNull: ['$likes', []] } },
        },
      },
      { $sort: { likesCount: -1, createdAt: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'users',
          localField: 'creator',
          foreignField: '_id',
          as: 'creator',
        },
      },
      { $unwind: '$creator' },
      {
        $project: {
          'creator.passwordHash': 0,
          'creator.email': 0,
        },
      },
    ]);

    const formatted = recipes.map((r) => ({
      ...r,
      savesCount: r.saves?.length || 0,
      isLiked: currentUserId ? r.likes?.some((id: any) => id.toString() === currentUserId) : false,
      isSaved: currentUserId ? r.saves?.some((id: any) => id.toString() === currentUserId) : false,
    }));

    res.status(200).json({
      success: true,
      recipes: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const categories = [
      { name: 'Breakfast', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80', description: 'Sun-drenched morning staples and quick bites' },
      { name: 'Lunch', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', description: 'Fresh, balanced midday fuel' },
      { name: 'Dinner', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', description: 'Comforting evening feasts and shared plates' },
      { name: 'Dessert', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80', description: 'Sweet indulgences, pastries, and treats' },
      { name: 'Vegan', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', description: 'Vibrant 100% plant-powered creations' },
      { name: 'Vegetarian', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', description: 'Wholesome garden-to-table recipes' },
      { name: 'Healthy', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80', description: 'Nutrient-rich, clean-fuel cooking' },
      { name: 'Quick Meals', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80', description: 'Dinner on the table in under 30 minutes' },
      { name: 'Baking', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', description: 'Artisanal breads, crusts, and flour crafts' },
      { name: 'Snacks', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80', description: 'Craveable nibbles for any hour' },
    ];

    // Compute live counts from DB for each category
    const populatedCategories = await Promise.all(
      categories.map(async (cat) => {
        const catLower = cat.name.toLowerCase();
        const query: any = { published: true };

        if (catLower === 'vegan') {
          query.$or = [
            { category: new RegExp('^vegan$', 'i') },
            { dietaryTags: { $in: [new RegExp('^vegan$', 'i')] } },
          ];
        } else if (catLower === 'vegetarian') {
          query.$or = [
            { category: new RegExp('^vegetarian$', 'i') },
            { dietaryTags: { $in: [new RegExp('^vegetarian$', 'i')] } },
          ];
        } else if (catLower === 'healthy') {
          query.$or = [
            { category: new RegExp('^healthy$', 'i') },
            { dietaryTags: { $in: [new RegExp('^healthy$', 'i')] } },
          ];
        } else if (catLower === 'quick meals') {
          query.$or = [
            { category: new RegExp('^quick meals$', 'i') },
            { totalTime: { $lte: 30 } },
          ];
        } else {
          query.category = new RegExp(`^${cat.name}$`, 'i');
        }

        const count = await Recipe.countDocuments(query);
        return {
          ...cat,
          count,
        };
      })
    );

    res.status(200).json({
      success: true,
      categories: populatedCategories,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadRecipeImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: 'Please upload an image file' });
      return;
    }

    const imageUrl = await handleImageUpload(req.file);

    res.status(200).json({
      success: true,
      url: imageUrl,
    });
  } catch (error) {
    next(error);
  }
};
