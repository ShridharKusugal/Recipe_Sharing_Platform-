import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';

interface RecipeSearchProps {
  initialValue?: string;
  onSearchChange: (value: string) => void;
}

export const RecipeSearch: React.FC<RecipeSearchProps> = ({
  initialValue = '',
  onSearchChange,
}) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  // Sync internal state when external initialValue changes
  useEffect(() => {
    setSearchTerm(initialValue);
  }, [initialValue]);

  // Debounced search
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 350);

    return () => clearTimeout(handler);
  }, [searchTerm, onSearchChange]);

  const quickPills = ['Biryani', 'Pasta', 'Dosa', 'Tacos', 'Ramen', 'Brownies', 'Pancakes'];

  return (
    <div className="w-full space-y-3">
      {/* Search Input Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search recipes by title, ingredient, cuisine, category..."
          className="w-full pl-11 pr-11 py-3.5 bg-surface border border-border rounded-2xl shadow-soft text-text placeholder-text-muted text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-text transition-colors"
            title="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Popular Search Suggestions */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-text-muted">
        <span className="flex items-center gap-1 font-semibold text-darkGreen shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          Popular:
        </span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {quickPills.map((pill) => (
            <button
              key={pill}
              onClick={() => setSearchTerm(pill)}
              className="px-2.5 py-1 rounded-full bg-surface border border-border hover:border-primary hover:text-primary transition-colors shrink-0"
            >
              {pill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
