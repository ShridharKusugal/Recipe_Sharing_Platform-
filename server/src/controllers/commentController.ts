import { Response, NextFunction } from 'express';
import { Comment } from '../models/Comment.js';
import { Recipe } from '../models/Recipe.js';
import { AuthRequest } from '../types/index.js';

export const getRecipeComments = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const comments = await Comment.find({ recipe: id })
      .populate('user', 'name username avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    next(error);
  }
};

export const addComment = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Please sign in to post a comment' });
      return;
    }

    const { id } = req.params;
    const { content } = req.body;

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      res.status(404).json({ success: false, message: 'Recipe not found' });
      return;
    }

    const comment = await Comment.create({
      recipe: id,
      user: req.user.id,
      content,
    });

    const populated = await Comment.findById(comment._id).populate('user', 'name username avatar');

    res.status(201).json({
      success: true,
      message: 'Comment posted',
      comment: populated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { commentId } = req.params;
    const comment = await Comment.findById(commentId);

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    // Allow author of comment or author of recipe to delete
    const recipe = await Recipe.findById(comment.recipe);
    const isCommentAuthor = comment.user.toString() === req.user.id;
    const isRecipeOwner = recipe && recipe.creator.toString() === req.user.id;

    if (!isCommentAuthor && !isRecipeOwner) {
      res.status(403).json({ success: false, message: 'You are not authorized to delete this comment' });
      return;
    }

    await Comment.findByIdAndDelete(commentId);

    res.status(200).json({
      success: true,
      message: 'Comment deleted',
    });
  } catch (error) {
    next(error);
  }
};
