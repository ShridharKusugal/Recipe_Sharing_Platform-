import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recipe } from '../../types/index.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { Avatar } from '../ui/Avatar.js';
import { Clock, Users, ArrowRight, Sparkles } from 'lucide-react';

interface FeaturedRecipeHighlightProps {
  recipe: Recipe;
}

export const FeaturedRecipeHighlight: React.FC<FeaturedRecipeHighlightProps> = ({ recipe }) => {
  const navigate = useNavigate();

  return (
    <section className="my-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface rounded-3xl border border-border overflow-hidden shadow-soft-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[320px] overflow-hidden bg-stone-100">
              <img
                src={recipe.coverImage}
                alt={recipe.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-xs font-bold text-darkGreen shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  Editor's Choice
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="md">
                    {recipe.category}
                  </Badge>
                  <Badge variant="neutral" size="md">
                    {recipe.cuisine}
                  </Badge>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-darkGreen leading-tight">
                  {recipe.title}
                </h3>

                <p className="text-text-muted text-sm sm:text-base leading-relaxed line-clamp-3">
                  {recipe.description}
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-xs sm:text-sm text-text-muted font-medium pt-2">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {recipe.totalTime} mins
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-primary" />
                    {recipe.servings} Servings
                  </span>
                  <span>•</span>
                  <span>{recipe.difficulty}</span>
                </div>
              </div>

              {/* Creator & Action */}
              <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={recipe.creator?.avatar}
                    name={recipe.creator?.name || 'Chef'}
                    size="md"
                  />
                  <div>
                    <p className="text-xs text-text-muted">Curated by</p>
                    <p className="text-sm font-bold text-darkGreen">{recipe.creator?.name}</p>
                  </div>
                </div>

                <Button
                  onClick={() => navigate(`/recipes/${recipe.slug || recipe._id}`)}
                  variant="primary"
                  size="md"
                  className="group"
                >
                  <span>View Recipe</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
