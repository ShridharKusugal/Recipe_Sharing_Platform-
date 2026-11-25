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

export const RecipesPage: React.FC = () => {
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
    placeholderData: (prev) => prev,
  });

  const recipes = data?.recipes || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  // Filter change handlers
  const handleFilterChange = (newFilters: Partial<RecipeFilterState>) => {
    setFilters((prev) => {
      const updated = { ...prev, ...newFilters, page: newFilters.page || 1 };

      // Update URL search parameters
      const params = new URLSearchParams();
      if (updated.search) params.set('search', updated.search);
      if (updated.category && updated.category !== 'All') params.set('category', updated.category);
      if (updated.cuisine && updated.cuisine !== 'All') params.set('cuisine', updated.cuisine);
      if (updated.sort && updated.sort !== 'newest') params.set('sort', updated.sort);
      if (updated.dietary && updated.dietary.length > 0) params.set('dietary', updated.dietary[0]);

      setSearchParams(params, { replace: true });
      return updated;
    });
  };

  const handleResetFilters = () => {
    const resetState: RecipeFilterState = {
      search: '',
      category: 'All',
      cuisine: 'All',
      difficulty: 'All',
      dietary: [],
      maxTime: undefined,
      sort: 'newest',
      page: 1,
      limit: 12,
    };
    setFilters(resetState);
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const activeFiltersCount = [
    filters.category !== 'All' ? 1 : 0,
    filters.cuisine !== 'All' ? 1 : 0,
    filters.difficulty !== 'All' ? 1 : 0,
    filters.dietary.length,
    filters.maxTime ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Top Banner / Header */}
      <div className="bg-surface border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Recipe Catalog & Directory
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-darkGreen mt-1 mb-3">
              Explore All Recipes
            </h1>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              Browse through our authentic, community-tested recipe collection. Filter by diet,
              cuisine, prep time, or cooking difficulty to find your perfect dish.
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="mt-8 max-w-2xl">
            <RecipeSearch
              initialValue={filters.search}
              onSearchChange={(search: string) => handleFilterChange({ search })}
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Results Bar and Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/80">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-darkGreen">
              {isLoading ? 'Searching recipes...' : `Showing ${recipes.length} of ${total} recipes`}
            </span>
            {activeFiltersCount > 0 && (
              <Badge variant="primary" size="sm">
                {activeFiltersCount} active filter{activeFiltersCount > 1 ? 's' : ''}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border text-sm font-medium text-text hover:bg-paleGreen/40 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-primary" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 bg-surface px-3 py-1.5 rounded-xl border border-border">
              <ArrowUpDown className="w-4 h-4 text-text-muted" />
              <label htmlFor="recipe-sort" className="text-xs font-semibold text-text-muted uppercase tracking-wider hidden sm:inline">
                Sort:
              </label>
              <select
                id="recipe-sort"
                value={filters.sort}
                onChange={(e) => handleFilterChange({ sort: e.target.value })}
                className="bg-transparent text-sm font-medium text-text focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Liked & Popular</option>
                <option value="quickest">Quickest Cook Time</option>
                <option value="alphabetical">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Pills Bar */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-xs text-text-muted font-medium">Applied:</span>

            {filters.category !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-semibold">
                Category: {filters.category}
                <button
                  onClick={() => handleFilterChange({ category: 'All' })}
                  className="hover:text-accent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filters.cuisine !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-semibold">
                Cuisine: {filters.cuisine}
                <button
                  onClick={() => handleFilterChange({ cuisine: 'All' })}
                  className="hover:text-accent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filters.difficulty !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-semibold">
                Difficulty: {filters.difficulty}
                <button
                  onClick={() => handleFilterChange({ difficulty: 'All' })}
                  className="hover:text-accent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filters.maxTime && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-semibold">
                Under {filters.maxTime} mins
                <button
                  onClick={() => handleFilterChange({ maxTime: undefined })}
                  className="hover:text-accent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filters.dietary.map((d) => (
              <span
                key={d}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-semibold"
              >
                {d}
                <button
                  onClick={() =>
                    handleFilterChange({
                      dietary: filters.dietary.filter((item) => item !== d),
                    })
                  }
                  className="hover:text-accent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}

            <button
              onClick={handleResetFilters}
              className="text-xs text-accent hover:underline font-medium ml-2"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-6">
          {/* Desktop Filter Sidebar with Animated Accordion Menus */}
          <div className="hidden lg:block lg:col-span-1">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Recipe Grid Area */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <RecipeGridSkeleton count={6} />
            ) : isError ? (
              <EmptyState
                title="Could not load recipes"
                description="We encountered an issue fetching recipes from the server. Please check your connection and try again."
                actionLabel="Try Again"
                onAction={() => refetch()}
              />
            ) : recipes.length === 0 ? (
              <EmptyState
                title="No recipes found"
                description="No recipes matched your selected filters or search terms. Try clearing some filters or searching with different keywords."
                actionLabel="Reset All Filters"
                onAction={handleResetFilters}
              />
            ) : (
              <div className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                  {recipes.map((recipe) => (
                    <RecipeCard key={recipe._id} recipe={recipe} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-3 pt-6 border-t border-border">
                    <button
                      onClick={() => handleFilterChange({ page: Math.max(1, filters.page - 1) })}
                      disabled={filters.page === 1}
                      className="p-2 rounded-xl bg-surface border border-border text-text disabled:opacity-40 disabled:cursor-not-allowed hover:bg-paleGreen/40 transition-colors"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => handleFilterChange({ page: pageNum })}
                          className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                            filters.page === pageNum
                              ? 'bg-primary text-white shadow-sm'
                              : 'bg-surface border border-border text-text hover:bg-paleGreen/40'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        handleFilterChange({ page: Math.min(totalPages, filters.page + 1) })
                      }
                      disabled={filters.page === totalPages}
                      className="p-2 rounded-xl bg-surface border border-border text-text disabled:opacity-40 disabled:cursor-not-allowed hover:bg-paleGreen/40 transition-colors"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        resultsCount={total}
      />
    </div>
  );
};
