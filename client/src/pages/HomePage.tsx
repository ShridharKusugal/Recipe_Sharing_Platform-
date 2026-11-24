import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { recipeService } from '../services/api.js';
import { Hero } from '../components/home/Hero.js';
import { FeaturedRecipeHighlight } from '../components/home/FeaturedRecipe.js';
import { CategoryGrid } from '../components/home/CategoryGrid.js';
import { TrendingSection } from '../components/home/TrendingSection.js';
import { CommunitySection } from '../components/home/CommunitySection.js';
import { NewsletterSection } from '../components/home/NewsletterSection.js';
import { RecipeCardSkeleton } from '../components/ui/LoadingSkeleton.js';

export const HomePage: React.FC = () => {
  // Query trending recipes
  const { data: trendingRecipes = [], isLoading: isTrendingLoading } = useQuery({
    queryKey: ['recipes', 'trending'],
    queryFn: () => recipeService.getTrending(8),
  });

  // Query categories
  const { data: categories = [] } = useQuery({
    queryKey: ['recipes', 'categories'],
    queryFn: () => recipeService.getCategories(),
  });

  // Query featured recipe
  const { data: featuredRecipe } = useQuery({
    queryKey: ['recipes', 'featured'],
    queryFn: () => recipeService.getFeatured(),
  });

  return (
    <div className="space-y-4">
      {/* Editorial Hero */}
      <Hero />

      {/* Featured Recipe Highlight */}
      {featuredRecipe && <FeaturedRecipeHighlight recipe={featuredRecipe} />}

      {/* Trending Recipes */}
      {isTrendingLoading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        </div>
      ) : (
        <TrendingSection recipes={trendingRecipes} />
      )}

      {/* Category Exploration */}
      <CategoryGrid categories={categories} />

      {/* Community Section */}
      <CommunitySection />

      {/* Newsletter Section */}
      <NewsletterSection />
    </div>
  );
};
