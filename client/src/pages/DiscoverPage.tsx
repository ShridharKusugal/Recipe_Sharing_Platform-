import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { recipeService } from '../services/api.js';
import { RecipeFilterState } from '../types/index.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { RecipeSearch } from '../components/recipe/RecipeSearch.js';
import { FilterSidebar } from '../components/recipe/FilterSidebar.js';
import { FilterDrawer } from '../components/recipe/FilterDrawer.js';
import { RecipeGridSkeleton } from '../components/ui/LoadingSkeleton.js';
import { EmptyState } from '../components/ui/EmptyState.js';
import { Badge } from '../components/ui/Badge.js';
import { SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const DiscoverPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial query params
  const categoryParam = searchParams.get('category') || 'All';
  const cuisineParam = searchParams.get('cuisine') || 'All';
  const dietaryParam = searchParams.get('dietary');
  const sortParam = searchParams.get('sort') || 'newest';
  const searchParam = searchParams.get('search') || '';

  const [filters, setFilters] = useState<RecipeFilterState>({
    search: searchParam,
    category: categoryParam,
    cuisine: cuisineParam,
    difficulty: 'All',
    dietary: dietaryParam ? [dietaryParam] : [],
    maxTime: undefined,
    sort: sortParam,
    page: 1,
    limit: 12,
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Sync state if URL search parameters change
  useEffect(() => {
    const cat = searchParams.get('category');
    const cui = searchParams.get('cuisine');
    const s = searchParams.get('sort');
    const q = searchParams.get('search');
    const d = searchParams.get('dietary');

    setFilters((prev) => ({
      ...prev,
      category: cat || prev.category,
      cuisine: cui || prev.cuisine,
      sort: s || prev.sort,
      search: q !== null ? q : prev.search,
      dietary: d ? [d] : prev.dietary,
    }));
  }, [searchParams]);

  // TanStack Query for recipes
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['recipes', filters],
    queryFn: () => recipeService.getAll(filters),
  });

  const handleFilterUpdate = (updates: Partial<RecipeFilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      cuisine: 'All',
      difficulty: 'All',
      dietary: [],
      maxTime: undefined,
      sort: 'newest',
      page: 1,
      limit: 12,
    });
    setSearchParams({});
  };

  const removeDietaryTag = (tag: string) => {
    handleFilterUpdate({
      dietary: filters.dietary.filter((t) => t !== tag),
      page: 1,
    });
  };

  const totalRecipes = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Title & Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Curated Culinary Vault
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-darkGreen">
            Discover Recipes
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            Explore authentic heritage recipes, seasonal creations, and everyday delights from
            passionate home cooks.
          </p>
        </div>

        {/* Reactive Search Bar */}
        <div className="max-w-3xl mx-auto">
          <RecipeSearch
            initialValue={filters.search}
            onSearchChange={(val) => handleFilterUpdate({ search: val, page: 1 })}
          />
        </div>

        {/* Active Filters Pills & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
          {/* Active filter badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-darkGreen">
              {isLoading ? 'Searching...' : `${totalRecipes} Recipes found`}
            </span>

            {filters.category !== 'All' && (
              <Badge variant="primary" size="sm" className="gap-1 pl-2.5 pr-1.5">
                <span>Category: {filters.category}</span>
                <button
                  onClick={() => handleFilterUpdate({ category: 'All' })}
                  className="hover:text-rose-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {filters.cuisine !== 'All' && (
              <Badge variant="neutral" size="sm" className="gap-1 pl-2.5 pr-1.5">
                <span>Cuisine: {filters.cuisine}</span>
                <button
                  onClick={() => handleFilterUpdate({ cuisine: 'All' })}
                  className="hover:text-rose-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {filters.difficulty !== 'All' && (
              <Badge variant="accent" size="sm" className="gap-1 pl-2.5 pr-1.5">
                <span>{filters.difficulty}</span>
                <button
                  onClick={() => handleFilterUpdate({ difficulty: 'All' })}
                  className="hover:text-rose-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {filters.maxTime && (
              <Badge variant="secondary" size="sm" className="gap-1 pl-2.5 pr-1.5">
                <span>≤ {filters.maxTime} mins</span>
                <button
                  onClick={() => handleFilterUpdate({ maxTime: undefined })}
                  className="hover:text-rose-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {filters.dietary.map((tag) => (
              <Badge key={tag} variant="primary" size="sm" className="gap-1 pl-2.5 pr-1.5">
                <span>{tag}</span>
                <button onClick={() => removeDietaryTag(tag)} className="hover:text-rose-600">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>

          {/* Right Controls: Sort & Mobile Filter Toggle */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-border text-xs font-semibold text-text shadow-soft"
            >
              <SlidersHorizontal className="w-4 h-4 text-primary" />
              <span>Filters</span>
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-2 bg-surface px-3 py-1.5 rounded-xl border border-border shadow-soft">
              <ArrowUpDown className="w-3.5 h-3.5 text-text-muted" />
              <select
                value={filters.sort}
                onChange={(e) => handleFilterUpdate({ sort: e.target.value, page: 1 })}
                className="bg-transparent text-xs font-semibold text-text focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="quickest">Quickest Cooking</option>
                <option value="alphabetical">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterUpdate}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Recipe Grid Area */}
          <div className="lg:col-span-3 space-y-8">
            {isLoading ? (
              <RecipeGridSkeleton count={6} />
            ) : isError ? (
              <div className="p-8 text-center bg-surface rounded-2xl border border-border">
                <p className="text-rose-600 font-semibold mb-2">Could not load recipes right now.</p>
                <button
                  onClick={() => refetch()}
                  className="text-xs text-primary underline font-medium"
                >
                  Try Again
                </button>
              </div>
            ) : data?.recipes.length === 0 ? (
              <EmptyState
                title="No recipes match your criteria"
                description="We couldn't find any recipes matching your current search terms and filter selections. Try clearing some filters."
                actionLabel="Clear All Filters"
                onAction={handleResetFilters}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                  {data?.recipes.map((recipe) => (
                    <RecipeCard key={recipe._id} recipe={recipe} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-3 pt-8 border-t border-border">
                    <button
                      onClick={() => handleFilterUpdate({ page: Math.max(1, filters.page - 1) })}
                      disabled={filters.page <= 1}
                      className="p-2 rounded-xl bg-surface border border-border text-text disabled:opacity-40 disabled:cursor-not-allowed hover:bg-paleGreen/40 transition-colors"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {Array.from({ length: totalPages }).map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handleFilterUpdate({ page: pageNum })}
                            className={`w-8 h-8 rounded-xl transition-colors ${
                              filters.page === pageNum
                                ? 'bg-primary text-white font-bold'
                                : 'bg-surface border border-border text-text hover:bg-paleGreen/40'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() =>
                        handleFilterUpdate({ page: Math.min(totalPages, filters.page + 1) })
                      }
                      disabled={filters.page >= totalPages}
                      className="p-2 rounded-xl bg-surface border border-border text-text disabled:opacity-40 disabled:cursor-not-allowed hover:bg-paleGreen/40 transition-colors"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Drawer */}
      <FilterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        filters={filters}
        onFilterChange={handleFilterUpdate}
        onResetFilters={handleResetFilters}
        resultsCount={totalRecipes}
      />
    </div>
  );
};
