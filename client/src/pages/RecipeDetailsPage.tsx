import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { recipeService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { useToast } from '../context/ToastContext.js';
import { Avatar } from '../components/ui/Avatar.js';
import { Badge } from '../components/ui/Badge.js';
import { Button } from '../components/ui/Button.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { IngredientChecklist } from '../components/recipe/IngredientChecklist.js';
import { CookingInstructions } from '../components/recipe/CookingInstructions.js';
import { CookingMode } from '../components/recipe/CookingMode.js';
import { CommentSection } from '../components/recipe/CommentSection.js';
import { ShareModal } from '../components/recipe/ShareModal.js';
import {
  Clock,
  Users,
  Heart,
  Bookmark,
  Share2,
  Calendar,
  ChefHat,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

export const RecipeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [isCookingModeOpen, setIsCookingModeOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // TanStack Query to fetch recipe and related recipes
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () => recipeService.getByIdOrSlug(id!),
    enabled: !!id,
  });

  const recipe = data?.recipe;
  const related = data?.related || [];

  // Local state for likes and saves
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(0);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [savesCount, setSavesCount] = useState<number>(0);

  // Sync state once data loads
  React.useEffect(() => {
    if (recipe) {
      setIsLiked(recipe.isLiked || false);
      setLikesCount(recipe.likesCount || 0);
      setIsSaved(recipe.isSaved || false);
      setSavesCount(recipe.savesCount || 0);
    }
  }, [recipe]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    const prevLiked = isLiked;
    const prevCount = likesCount;

    setIsLiked(!prevLiked);
    setLikesCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);

    try {
      const res = await recipeService.toggleLike(recipe!._id);
      setIsLiked(res.isLiked);
      setLikesCount(res.likesCount);
    } catch {
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
      showToast('Could not like recipe.', 'error');
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    const prevSaved = isSaved;
    const prevCount = savesCount;

    setIsSaved(!prevSaved);
    setSavesCount(prevSaved ? Math.max(0, prevCount - 1) : prevCount + 1);

    try {
      const res = await recipeService.toggleSave(recipe!._id);
      setIsSaved(res.isSaved);
      setSavesCount(res.savesCount);
      showToast(res.isSaved ? 'Recipe saved to collection!' : 'Recipe unsaved.', 'success');
    } catch {
      setIsSaved(prevSaved);
      setSavesCount(prevCount);
      showToast('Could not save recipe.', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-paleGreen border border-primary/20 flex items-center justify-center text-primary mx-auto animate-pulse">
          <ChefHat className="w-8 h-8" />
        </div>
        <p className="font-serif text-2xl font-bold text-darkGreen">Plating your recipe...</p>
      </div>
    );
  }

  if (isError || !recipe) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-darkGreen">Recipe Not Found</h2>
        <p className="text-text-muted text-sm">
          The recipe you are looking for may have been removed or the link is expired.
        </p>
        <Link to="/recipes">
          <Button variant="primary" size="md">
            Explore All Recipes
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="py-6 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Link */}
        <Link
          to="/recipes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Recipes</span>
        </Link>

        {/* Recipe Header: Title & Badges */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" size="md">
              {recipe.category}
            </Badge>
            <Badge variant="neutral" size="md">
              {recipe.cuisine}
            </Badge>
            <Badge variant="accent" size="md">
              {recipe.difficulty}
            </Badge>

            {recipe.dietaryTags?.map((tag) => (
              <Badge key={tag} variant="secondary" size="md">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-darkGreen leading-[1.12]">
            {recipe.title}
          </h1>

          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-3xl">
            {recipe.description}
          </p>

          {/* Creator byline & action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
            {/* Creator byline */}
            <Link
              to={`/profile/${recipe.creator?.username}`}
              className="flex items-center gap-3 group"
            >
              <Avatar
                src={recipe.creator?.avatar}
                name={recipe.creator?.name || 'Chef'}
                size="md"
              />
              <div>
                <p className="text-sm font-bold text-darkGreen group-hover:text-primary transition-colors">
                  {recipe.creator?.name}
                </p>
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span>@{recipe.creator?.username}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(recipe.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </Link>

            {/* Like, Save, Share buttons */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {/* Like Button */}
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-all active:scale-95 ${
                  isLiked
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-surface border-border text-text hover:bg-paleGreen/40'
                }`}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isLiked ? 'text-rose-600 fill-rose-600' : 'text-text-muted'
                  }`}
                />
                <span>{likesCount} Likes</span>
              </button>

              {/* Save Button */}
              <button
                onClick={handleSave}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-all active:scale-95 ${
                  isSaved
                    ? 'bg-accent-light border-accent/40 text-accent'
                    : 'bg-surface border-border text-text hover:bg-paleGreen/40'
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 transition-colors ${
                    isSaved ? 'text-accent fill-accent' : 'text-text-muted'
                  }`}
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              {/* Share Button */}
              <button
                onClick={() => setIsShareModalOpen(true)}
                className="p-2.5 rounded-full bg-surface border border-border text-text hover:text-primary hover:bg-paleGreen/40 transition-colors"
                title="Share recipe"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Hero Cover Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-soft-lg border border-border bg-stone-100">
          <img
            src={recipe.coverImage}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Metadata Banner: Prep, Cook, Total Time, Servings */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-soft grid grid-cols-2 sm:grid-cols-4 gap-4 text-center divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="pt-2 sm:pt-0">
            <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
              Prep Time
            </span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-darkGreen mt-0.5">
              {recipe.prepTime} mins
            </p>
          </div>

          <div className="pt-2 sm:pt-0">
            <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
              Cook Time
            </span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-darkGreen mt-0.5">
              {recipe.cookTime} mins
            </p>
          </div>

          <div className="pt-2 sm:pt-0">
            <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
              Total Time
            </span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-darkGreen mt-0.5">
              {recipe.totalTime} mins
            </p>
          </div>

          <div className="pt-2 sm:pt-0">
            <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
              Servings
            </span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-darkGreen mt-0.5">
              {recipe.servings} People
            </p>
          </div>
        </div>

        {/* Ingredients & Instructions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Ingredients Checklist (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <IngredientChecklist
              initialServings={recipe.servings}
              ingredients={recipe.ingredients}
              recipeId={recipe._id}
            />
          </div>

          {/* Cooking Instructions (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <CookingInstructions
              instructions={recipe.instructions}
              onOpenCookingMode={() => setIsCookingModeOpen(true)}
            />

            {/* Comments Section */}
            <CommentSection recipeId={recipe._id} />
          </div>
        </div>

        {/* Related Recipes */}
        {related.length > 0 && (
          <div className="pt-12 border-t border-border space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-accent">
                  More Culinary Inspiration
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">
                  You Might Also Savor
                </h3>
              </div>
              <Link to="/recipes" className="text-xs font-semibold text-primary hover:underline">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel: any) => (
                <RecipeCard key={rel._id} recipe={rel} compact />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Step-by-Step Cooking Mode */}
      <CookingMode
        isOpen={isCookingModeOpen}
        onClose={() => setIsCookingModeOpen(false)}
        recipeTitle={recipe.title}
        coverImage={recipe.coverImage}
        instructions={recipe.instructions}
        ingredients={recipe.ingredients}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        recipeTitle={recipe.title}
      />
    </article>
  );
};
