import { Response, NextFunction } from 'express';
import { User } from '../models/User.js';
import { Recipe } from '../models/Recipe.js';
import { AuthRequest } from '../types/index.js';

export const getUserProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username: username.toLowerCase() }).select('-passwordHash');

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const currentUserId = req.user?.id;
    const isFollowing = currentUserId
      ? user.followers.some((f) => f.toString() === currentUserId)
      : false;

    // Get user's published recipes
    const recipes = await Recipe.find({ creator: user._id, published: true })
      .sort({ createdAt: -1 })
      .populate('creator', 'name username avatar');

    const formattedRecipes = recipes.map((r) => {
      const obj = r.toObject();
      return {
        ...obj,
        likesCount: obj.likes.length,
        savesCount: obj.saves.length,
        isLiked: currentUserId ? obj.likes.some((uid: any) => uid.toString() === currentUserId) : false,
        isSaved: currentUserId ? obj.saves.some((uid: any) => uid.toString() === currentUserId) : false,
      };
    });

    res.status(200).json({
      success: true,
      profile: {
        id: user._id,
        name: user.name,
        username: user.username,
        avatar: user.avatar,
        coverImage: user.coverImage,
        bio: user.bio,
        location: user.location,
        followersCount: user.followers.length,
        followingCount: user.following.length,
        recipeCount: recipes.length,
        createdAt: user.createdAt,
        isFollowing,
        isSelf: currentUserId ? currentUserId === user._id.toString() : false,
      },
      recipes: formattedRecipes,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyRecipes = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const recipes = await Recipe.find({ creator: req.user.id })
      .sort({ createdAt: -1 })
      .populate('creator', 'name username avatar');

    const currentUserId = req.user.id;
    const formatted = recipes.map((r) => {
      const obj = r.toObject();
      return {
        ...obj,
        likesCount: obj.likes.length,
        savesCount: obj.saves.length,
        isLiked: obj.likes.some((uid: any) => uid.toString() === currentUserId),
        isSaved: obj.saves.some((uid: any) => uid.toString() === currentUserId),
      };
    });

    res.status(200).json({
      success: true,
      count: formatted.length,
      recipes: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const getMySavedRecipes = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const recipes = await Recipe.find({ saves: req.user.id, published: true })
      .sort({ createdAt: -1 })
      .populate('creator', 'name username avatar');

    const currentUserId = req.user.id;
    const formatted = recipes.map((r) => {
      const obj = r.toObject();
      return {
        ...obj,
        likesCount: obj.likes.length,
        savesCount: obj.saves.length,
        isLiked: obj.likes.some((uid: any) => uid.toString() === currentUserId),
        isSaved: true,
      };
    });

    res.status(200).json({
      success: true,
      count: formatted.length,
      recipes: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const toggleFollowUser = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { username } = req.params;
    const targetUser = await User.findOne({ username: username.toLowerCase() });

    if (!targetUser) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    if (targetUser._id.toString() === req.user.id) {
      res.status(400).json({ success: false, message: 'You cannot follow yourself' });
      return;
    }

    const currentUserId = req.user.id;
    const isFollowing = targetUser.followers.some((f) => f.toString() === currentUserId);

    if (isFollowing) {
      // Unfollow
      await User.findByIdAndUpdate(targetUser._id, { $pull: { followers: currentUserId } });
      await User.findByIdAndUpdate(currentUserId, { $pull: { following: targetUser._id } });

      const updated = await User.findById(targetUser._id).select('followers');
      res.status(200).json({
        success: true,
        isFollowing: false,
        followersCount: updated?.followers.length || 0,
      });
    } else {
      // Follow
      await User.findByIdAndUpdate(targetUser._id, { $addToSet: { followers: currentUserId } });
      await User.findByIdAndUpdate(currentUserId, { $addToSet: { following: targetUser._id } });

      const updated = await User.findById(targetUser._id).select('followers');
      res.status(200).json({
        success: true,
        isFollowing: true,
        followersCount: updated?.followers.length || 0,
      });
    }
  } catch (error) {
    next(error);
  }
};
