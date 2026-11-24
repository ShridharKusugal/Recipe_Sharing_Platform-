import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recipe } from '../../types/index.js';
import { Avatar } from '../ui/Avatar.js';
import { Badge } from '../ui/Badge.js';
import { useAuth } from '../../context/AuthContext.js';
import { recipeService } from '../../services/api.js';
import { useToast } from '../../context/ToastContext.js';
import { Heart, Bookmark, Clock, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  compact?: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, compact = false }) => {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [isLiked, setIsLiked] = useState<boolean>(recipe.isLiked || false);
  const [likesCount, setLikesCount] = useState<number>(recipe.likesCount || 0);

  const [isSaved, setIsSaved] = useState<boolean>(recipe.isSaved || false);
  const [savesCount, setSavesCount] = useState<number>(recipe.savesCount || 0);

  const handleCardClick = () => {
    navigate(`/recipes/${recipe.slug || recipe._id}`);
  };

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    // Optimistic update
    const prevLiked = isLiked;
    const prevCount = likesCount;

    setIsLiked(!prevLiked);
    setLikesCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);

    try {
      const res = await recipeService.toggleLike(recipe._id);
      setIsLiked(res.isLiked);
      setLikesCount(res.likesCount);
    } catch (err) {
      // Revert on error
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
      showToast('Could not update like status.', 'error');
    }
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    const prevSaved = isSaved;
    const prevCount = savesCount;

    setIsSaved(!prevSaved);
    setSavesCount(prevSaved ? Math.max(0, prevCount - 1) : prevCount + 1);

    try {
      const res = await recipeService.toggleSave(recipe._id);
      setIsSaved(res.isSaved);
      setSavesCount(res.savesCount);
      showToast(res.isSaved ? 'Recipe saved to collection!' : 'Recipe removed from saved.', 'success');
    } catch (err) {
      setIsSaved(prevSaved);
      setSavesCount(prevCount);
      showToast('Could not save recipe.', 'error');
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'primary';
      case 'Medium':
        return 'secondary';
      case 'Hard':
        return 'accent';
      default:
        return 'neutral';
    }
  };

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={handleCardClick}
      className="group bg-surface rounded-2xl border border-border overflow-hidden shadow-soft hover:shadow-lift transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Cover Image Container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={recipe.coverImage}
          alt={recipe.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Category & Cuisine Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <Badge variant="primary" size="sm">
            {recipe.category}
          </Badge>
          <span className="bg-darkGreen/80 backdrop-blur-md text-white text-[11px] font-medium px-2 py-0.5 rounded-full shadow-sm">
            {recipe.cuisine}
          </span>
        </div>

        {/* Bookmark/Save action button */}
        <button
          onClick={handleSave}
          aria-label={isSaved ? 'Unsave recipe' : 'Save recipe'}
          className="absolute top-3 right-3 p-2 rounded-full bg-surface/90 hover:bg-surface text-text backdrop-blur-md shadow-sm transition-transform active:scale-90 z-10"
        >
          <Bookmark
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'text-accent fill-accent' : 'text-text hover:text-accent'
            }`}
          />
        </button>

        {/* Subtle Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          {/* Metadata chips */}
          <div className="flex items-center gap-3 text-xs text-text-muted mb-2 font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {recipe.totalTime} mins
            </span>
            <span>•</span>
            <Badge variant={getDifficultyColor(recipe.difficulty) as any} size="sm">
              {recipe.difficulty}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="font-serif text-lg sm:text-xl font-bold text-darkGreen group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {recipe.title}
          </h3>

          {/* Description snippet */}
          {!compact && (
            <p className="text-xs sm:text-sm text-text-muted line-clamp-2 mt-1.5 leading-relaxed">
              {recipe.description}
            </p>
          )}
        </div>

        {/* Footer info: Creator & Like button */}
        <div className="pt-3 border-t border-border flex items-center justify-between mt-auto">
          {/* Creator Profile Link */}
          <Link
            to={`/profile/${recipe.creator?.username}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 group/creator overflow-hidden"
          >
            <Avatar
              src={recipe.creator?.avatar}
              name={recipe.creator?.name || 'Chef'}
              size="sm"
            />
            <span className="text-xs font-medium text-text group-hover/creator:text-primary transition-colors truncate">
              {recipe.creator?.name || 'Chef'}
            </span>
          </Link>

          {/* Like button */}
          <button
            onClick={handleLike}
            aria-label={isLiked ? 'Unlike' : 'Like'}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-paleGreen/40 hover:bg-paleGreen transition-colors"
          >
            <motion.div whileTap={{ scale: 1.3 }} transition={{ duration: 0.15 }}>
              <Heart
                className={`w-3.5 h-3.5 transition-colors ${
                  isLiked ? 'text-accent fill-accent' : 'text-text-muted'
                }`}
              />
            </motion.div>
            <span className={isLiked ? 'text-accent' : 'text-text-muted'}>{likesCount}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
