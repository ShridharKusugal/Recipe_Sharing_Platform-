import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { recipeService } from '../services/api.js';
import { Category } from '../types/index.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { RecipeGridSkeleton } from '../components/ui/LoadingSkeleton.js';
import { Badge } from '../components/ui/Badge.js';
import { EmptyState } from '../components/ui/EmptyState.js';
import {
  Sparkles,
  ArrowRight,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Leaf,
  Heart,
  Clock,
  Croissant,
  Sandwich,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Breakfast: <Coffee className="w-5 h-5" />,
  Lunch: <Sun className="w-5 h-5" />,
  Dinner: <Moon className="w-5 h-5" />,
  Dessert: <Cookie className="w-5 h-5" />,
  Vegan: <Leaf className="w-5 h-5" />,
  Vegetarian: <Utensils className="w-5 h-5" />,
  Healthy: <Heart className="w-5 h-5" />,
  'Quick Meals': <Clock className="w-5 h-5" />,
  Baking: <Croissant className="w-5 h-5" />,
  Snacks: <Sandwich className="w-5 h-5" />,
};

export const CategoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);

  // Fetch all categories with live counts from backend
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: () => recipeService.getCategories(),
  });

  // Fetch recipes for the active category preview
  const { data: recipesData, isLoading: isRecipesLoading } = useQuery({
    queryKey: ['category-recipes', selectedCategory],
    queryFn: () =>
      recipeService.getAll({
        category: selectedCategory === 'All' ? undefined : selectedCategory,
        limit: 12,
        sort: 'popular',
      }),
  });

  const previewRecipes = recipesData?.recipes || [];

  const handleSelectCategory = (catName: string) => {
    setSelectedCategory(catName);
    if (catName === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catName });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Editorial Header */}
      <section className="bg-surface border-b border-border py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Culinary Taxonomy & Exploration
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-darkGreen tracking-tight mb-4">
              Explore Recipes by Category
            </h1>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              Whether you are planning a fast 15-minute weeknight dinner, whipping up crisp golden snacks,
              baking sourdough loaves, or exploring 100% plant-powered vegan bowls, discover
              every recipe with authentic ingredients and tested cooking instructions.
            </p>
          </div>

          {/* Quick Category Tab Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2 pt-4 border-t border-border/80">
            <button
              onClick={() => handleSelectCategory('All')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === 'All'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface border border-border text-text hover:bg-paleGreen/40'
              }`}
            >
              All Categories
            </button>

            {categories.map((cat: Category) => {
              const isActive = selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.name}
                  onClick={() => handleSelectCategory(cat.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-surface border border-border text-text hover:bg-paleGreen/40'
                  }`}
                >
                  <span className="text-base">{CATEGORY_ICONS[cat.name] || '🍽️'}</span>
                  <span>{cat.name}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-paleGreen text-darkGreen'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10 Category Visual Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">
              All 10 Culinary Categories
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Select any card to preview recipes or jump directly into the full filter directory.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map((cat: Category) => {
            const isSelected = selectedCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <motion.div
                key={cat.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => handleSelectCategory(cat.name)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-surface border transition-all duration-300 shadow-sm flex flex-col justify-between ${
                  isSelected
                    ? 'ring-2 ring-primary border-primary shadow-soft'
                    : 'border-border hover:border-primary/40 hover:shadow-md'
                }`}
              >
                <div className="relative h-36 overflow-hidden bg-paleGreen/40">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/80 via-darkGreen/20 to-transparent" />
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-surface/90 backdrop-blur-sm text-[11px] font-bold text-darkGreen shadow-sm">
                      {cat.count} {cat.count === 1 ? 'Recipe' : 'Recipes'}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-white">
                    <span className="p-1.5 rounded-lg bg-surface/20 backdrop-blur-sm text-sm">
                      {CATEGORY_ICONS[cat.name] || '🍽️'}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-white drop-shadow-sm">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary group-hover:text-darkGreen transition-colors flex items-center gap-1">
                      {isSelected ? 'Viewing Below' : 'Browse Recipes'}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Active Category Recipes Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Selected Showcase
              </span>
              <Badge variant="primary" size="sm">
                {selectedCategory}
              </Badge>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen mt-1">
              {selectedCategory === 'All' ? 'Trending Recipes from All Categories' : `${selectedCategory} Recipes`}
            </h2>
          </div>

          <Link
            to={selectedCategory === 'All' ? '/recipes' : `/recipes?category=${encodeURIComponent(selectedCategory)}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-darkGreen transition-colors shadow-sm self-start sm:self-auto"
          >
            <span>Open in Filter Studio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Recipes Grid */}
        {isRecipesLoading ? (
          <RecipeGridSkeleton count={8} />
        ) : previewRecipes.length === 0 ? (
          <EmptyState
            title={`No recipes found in ${selectedCategory}`}
            description="We are regularly adding authentic dishes tested by our culinary creators. Check back soon or view all recipes."
            actionLabel="View All Recipes"
            onAction={() => handleSelectCategory('All')}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {previewRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
