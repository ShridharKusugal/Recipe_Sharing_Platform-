import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { recipeService } from '../services/api.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { RecipeGridSkeleton } from '../components/ui/LoadingSkeleton.js';
import { Badge } from '../components/ui/Badge.js';
import { Button } from '../components/ui/Button.js';
import {
  Compass,
  Sparkles,
  Dices,
  Flame,
  ArrowRight,
  Clock,
  Leaf,
  Heart,
  Croissant,
  UtensilsCrossed,
  ChefHat,
  Search,
} from 'lucide-react';

interface MoodFilter {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  category?: string;
  dietary?: string;
  maxTime?: number;
}

const COOKING_MOODS: MoodFilter[] = [
  {
    id: 'quick',
    label: 'Fast & Weeknight',
    icon: <Clock className="w-4 h-4" />,
    description: 'Under 30-minute mouthwatering meals',
    maxTime: 30,
  },
  {
    id: 'vegan',
    label: 'Plant Powered',
    icon: <Leaf className="w-4 h-4" />,
    description: '100% vibrant, hearty vegan dishes',
    category: 'Vegan',
  },
  {
    id: 'comfort',
    label: 'Deep Comfort',
    icon: <Heart className="w-4 h-4" />,
    description: 'Rich slow curries, risottos & broths',
    category: 'Dinner',
  },
  {
    id: 'baking',
    label: 'Weekend Baker',
    icon: <Croissant className="w-4 h-4" />,
    description: 'Focaccia, banana bread & morning brioche',
    category: 'Baking',
  },
  {
    id: 'healthy',
    label: 'Clean & Vibrant',
    icon: <Sparkles className="w-4 h-4" />,
    description: 'Nourishing grain bowls & superfoods',
    category: 'Healthy',
  },
  {
    id: 'snacks',
    label: 'Crisp Snacks',
    icon: <Flame className="w-4 h-4" />,
    description: 'Samosas, vadas & roasted spiced nuts',
    category: 'Snacks',
  },
];

const TRENDING_TAGS = [
  'Garlic Chili Oil',
  'Paneer Butter Masala',
  'Masala Dosa',
  'Tonkotsu Ramen',
  'Focaccia',
  'Banana Bread',
  'Falafel Bowl',
  'Birria Tacos',
  'Tiramisu',
];

export const DiscoverPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<MoodFilter>(COOKING_MOODS[0]);
  const [isRolling, setIsRolling] = useState(false);
  const [randomRecipe, setRandomRecipe] = useState<any | null>(null);

  // Fetch all recipes to populate randomizer and pools
  const { data: allRecipesData } = useQuery({
    queryKey: ['discover-all-recipes'],
    queryFn: () => recipeService.getAll({ limit: 40 }),
  });

  const allRecipes = allRecipesData?.recipes || [];

  // Query recipes for current active mood
  const { data: moodRecipesData, isLoading: isMoodLoading } = useQuery({
    queryKey: ['discover-mood-recipes', selectedMood.id],
    queryFn: () =>
      recipeService.getAll({
        category: selectedMood.category,
        dietary: selectedMood.dietary ? [selectedMood.dietary] : undefined,
        maxTime: selectedMood.maxTime,
        limit: 8,
      }),
  });

  const moodRecipes = moodRecipesData?.recipes || [];

  // Surprise Me Randomizer
  const handleRollDice = () => {
    if (allRecipes.length === 0) return;
    setIsRolling(true);

    let counter = 0;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * allRecipes.length);
      setRandomRecipe(allRecipes[randomIdx]);
      counter++;
      if (counter > 8) {
        clearInterval(interval);
        setIsRolling(false);
      }
    }, 120);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Editorial Hero Banner */}
      <section className="bg-surface border-b border-border py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-bold uppercase tracking-widest mb-3">
              <Compass className="w-3.5 h-3.5 text-primary" />
              Culinary Discovery Hub
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-darkGreen tracking-tight mb-4">
              Find Your Next Kitchen Obsession
            </h1>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              Step beyond the ordinary. Explore recipes tailored to your current cooking mood,
              spin our interactive dish roulette, or explore seasonal curations by top culinary creators.
            </p>
          </div>

          {/* Quick Search Jump */}
          <div className="mt-8 max-w-xl flex items-center gap-2 p-1.5 rounded-2xl bg-background border border-border shadow-soft">
            <Search className="w-5 h-5 text-text-muted ml-3" />
            <input
              type="text"
              placeholder="Search recipes, ingredients (e.g. paneer, ramen, avocado)..."
              className="w-full bg-transparent text-sm py-2 px-2 text-text focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  if (target.value.trim()) {
                    navigate(`/recipes?search=${encodeURIComponent(target.value.trim())}`);
                  }
                }
              }}
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/recipes')}
            >
              Explore
            </Button>
          </div>

          {/* Trending Flavors pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-text-muted font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Trending flavors:
            </span>
            {TRENDING_TAGS.map((tag) => (
              <Link
                key={tag}
                to={`/recipes?search=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full bg-background border border-border text-xs font-medium text-text hover:border-primary hover:text-primary transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Mood Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Personalized Inspiration
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen mt-1">
              What Is Your Cooking Mood Today?
            </h2>
          </div>
          <Link
            to="/recipes"
            className="text-sm font-semibold text-primary hover:text-darkGreen flex items-center gap-1"
          >
            <span>Open full directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mood Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {COOKING_MOODS.map((mood) => {
            const isActive = selectedMood.id === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-soft ring-2 ring-primary/20 scale-[1.02]'
                    : 'bg-surface border-border text-text hover:border-primary/50 hover:bg-paleGreen/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`p-2 rounded-xl text-sm ${
                      isActive ? 'bg-white/20 text-white' : 'bg-paleGreen text-darkGreen'
                    }`}
                  >
                    {mood.icon}
                  </span>
                  {isActive && <Sparkles className="w-3.5 h-3.5 text-accent" />}
                </div>
                <div>
                  <h4 className="font-semibold text-sm leading-tight mb-1">{mood.label}</h4>
                  <p
                    className={`text-[11px] leading-tight line-clamp-2 ${
                      isActive ? 'text-white/80' : 'text-text-muted'
                    }`}
                  >
                    {mood.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mood Recipes Grid */}
        {isMoodLoading ? (
          <RecipeGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {moodRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>

      {/* Surprise Me / Recipe Roulette Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl bg-surface border border-border p-8 sm:p-12 shadow-soft flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-bold uppercase tracking-widest mb-3">
              <Dices className="w-3.5 h-3.5 text-accent" />
              Kitchen Indecision Solver
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen tracking-tight mb-3">
              Can’t Decide What to Cook Tonight?
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6">
              Let fate guide your dinner. Tap our culinary randomizer to pick a hand-tested recipe
              featuring authentic ingredients, realistic timings, and rich step-by-step guidance.
            </p>

            <Button
              variant="accent"
              size="lg"
              disabled={isRolling}
              onClick={handleRollDice}
            >
              <Dices className={`w-5 h-5 mr-2 ${isRolling ? 'animate-spin' : ''}`} />
              <span>{isRolling ? 'Spinning the Flavor Wheel...' : 'Roll the Flavor Dice'}</span>
            </Button>
          </div>

          {/* Revealed Roulette Card */}
          <div className="w-full max-w-sm">
            {randomRecipe ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-2xl overflow-hidden bg-background border-2 border-accent/40 shadow-xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={randomRecipe.coverImage}
                    alt={randomRecipe.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-surface/90 text-xs font-bold text-darkGreen">
                      🎲 Today’s Pick
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    {randomRecipe.cuisine} • {randomRecipe.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-darkGreen mt-1 mb-2 line-clamp-1">
                    {randomRecipe.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-text-muted mb-4">
                    <span>⏱ {randomRecipe.totalTime} mins</span>
                    <span>📊 {randomRecipe.difficulty}</span>
                    <span>🥣 {randomRecipe.ingredients?.length || 0} ingredients</span>
                  </div>
                  <Link
                    to={`/recipes/${randomRecipe._id}`}
                    className="block text-center w-full py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-darkGreen transition-colors shadow-sm"
                  >
                    Cook This Recipe Now →
                  </Link>
                </div>
              </motion.div>
            ) : (
              <div className="h-64 rounded-2xl border-2 border-dashed border-border bg-background flex flex-col items-center justify-center p-6 text-center text-text-muted">
                <Dices className="w-12 h-12 text-primary/40 mb-3" />
                <p className="text-sm font-medium">Hit the button above to pick a surprise recipe!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Explore All Link CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-darkGreen text-white text-base font-semibold hover:bg-primary transition-all shadow-md group"
        >
          <span>View All 36+ Tested Recipes in the Catalog</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>
    </div>
  );
};
