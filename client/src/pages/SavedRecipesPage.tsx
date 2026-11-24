import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { userService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { EmptyState } from '../components/ui/EmptyState.js';
import { RecipeCardSkeleton } from '../components/ui/LoadingSkeleton.js';
import { Button } from '../components/ui/Button.js';
import { Bookmark, Search, ArrowRight } from 'lucide-react';

export const SavedRecipesPage: React.FC = () => {
  const { isAuthenticated, openAuthModal } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const { data: savedRecipes = [], isLoading } = useQuery({
    queryKey: ['savedRecipes'],
    queryFn: () => userService.getMySaved(),
    enabled: !!isAuthenticated,
  });

  const filteredRecipes = savedRecipes.filter(
    (r) =>
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-paleGreen text-darkGreen flex items-center justify-center mx-auto shadow-sm">
          <Bookmark className="w-8 h-8 text-primary" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-darkGreen">
          Your Saved Recipe Collection
        </h2>
        <p className="text-text-muted text-sm sm:text-base leading-relaxed">
          Sign in to Savorly to bookmark your favorite dishes, organize weekend dinners, and keep
          cherished kitchen inspirations handy.
        </p>
        <Button onClick={() => openAuthModal('login')} variant="primary" size="lg">
          Sign In to View Collection
        </Button>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-accent">
              Personal Cookbook
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen mt-1">
              Saved Recipes ({savedRecipes.length})
            </h1>
          </div>

          {/* Quick Search within saved */}
          {savedRecipes.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-text-muted absolute inset-y-0 left-3 my-auto pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search saved dishes..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-surface border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          )}
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        ) : savedRecipes.length === 0 ? (
          <EmptyState
            title="Your collection is currently empty"
            description="Explore our vault of 24+ curated recipes and tap the bookmark icon on any dish to save it here."
            actionLabel="Discover Recipes"
            onAction={() => (window.location.href = '/recipes')}
          />
        ) : filteredRecipes.length === 0 ? (
          <EmptyState
            title="No matching saved recipes"
            description={`No saved recipes match "${searchTerm}".`}
            actionLabel="Clear Search"
            onAction={() => setSearchTerm('')}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
