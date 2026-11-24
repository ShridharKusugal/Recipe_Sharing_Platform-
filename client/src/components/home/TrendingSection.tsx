import React from 'react';
import { Link } from 'react-router-dom';
import { Recipe } from '../../types/index.js';
import { RecipeCard } from '../recipe/RecipeCard.js';
import { ArrowRight, Flame } from 'lucide-react';

interface TrendingSectionProps {
  recipes: Recipe[];
}

export const TrendingSection: React.FC<TrendingSectionProps> = ({ recipes }) => {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-accent">
              <Flame className="w-4 h-4 fill-accent" />
              <span>Community Favorites</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen mt-1">
              Trending Recipes
            </h2>
          </div>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-darkGreen transition-colors group"
          >
            <span>Explore All 24+ Recipes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {recipes.slice(0, 8).map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </section>
  );
};
