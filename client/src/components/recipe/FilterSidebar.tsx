import React from 'react';
import { RecipeFilterState } from '../../types/index.js';
import { RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  filters: RecipeFilterState;
  onFilterChange: (updates: Partial<RecipeFilterState>) => void;
  onResetFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
}) => {
  const categories = [
    'All',
    'Breakfast',
    'Lunch',
    'Dinner',
    'Dessert',
    'Vegan',
    'Vegetarian',
    'Healthy',
    'Quick Meals',
    'Baking',
    'Snacks',
  ];

  const cuisines = [
    'All',
    'Indian',
    'Italian',
    'Mexican',
    'Asian',
    'Mediterranean',
    'American',
    'Other',
  ];

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const timeOptions = [
    { label: 'Any time', value: undefined },
    { label: 'Under 15 mins', value: 15 },
    { label: 'Under 30 mins', value: 30 },
    { label: 'Under 60 mins', value: 60 },
  ];

  const dietaryOptions = [
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Dairy-Free',
    'High Protein',
    'Healthy',
    'Quick Meal',
  ];

  const toggleDietary = (tag: string) => {
    const current = filters.dietary || [];
    if (current.includes(tag)) {
      onFilterChange({ dietary: current.filter((t) => t !== tag), page: 1 });
    } else {
      onFilterChange({ dietary: [...current, tag], page: 1 });
    }
  };

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.cuisine !== 'All' ||
    filters.difficulty !== 'All' ||
    filters.maxTime !== undefined ||
    (filters.dietary && filters.dietary.length > 0) ||
    filters.search !== '';

  return (
    <aside className="w-full space-y-6 bg-surface p-6 rounded-2xl border border-border shadow-soft">
      {/* Header with Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <h3 className="font-serif font-bold text-lg text-darkGreen">Filter Recipes</h3>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="flex items-center gap-1 text-xs text-accent hover:text-accent-hover font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-2.5">
          Category
        </label>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange({ category: cat, page: 1 })}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                filters.category === cat
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-background text-text border-border hover:bg-paleGreen/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cuisine Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-2.5">
          Cuisine
        </label>
        <div className="flex flex-wrap gap-1.5">
          {cuisines.map((c) => (
            <button
              key={c}
              onClick={() => onFilterChange({ cuisine: c, page: 1 })}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                filters.cuisine === c
                  ? 'bg-darkGreen text-white border-darkGreen font-semibold'
                  : 'bg-background text-text border-border hover:bg-paleGreen/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Cooking Time Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-2.5">
          Max Cooking Time
        </label>
        <div className="space-y-1.5">
          {timeOptions.map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-2 text-xs text-text cursor-pointer hover:text-primary transition-colors"
            >
              <input
                type="radio"
                name="maxTime"
                checked={filters.maxTime === opt.value}
                onChange={() => onFilterChange({ maxTime: opt.value, page: 1 })}
                className="w-4 h-4 text-primary focus:ring-primary border-border accent-primary"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-2.5">
          Difficulty
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => onFilterChange({ difficulty: diff, page: 1 })}
              className={`text-xs py-1.5 px-2 rounded-xl border text-center transition-colors ${
                filters.difficulty === diff
                  ? 'bg-accent text-white border-accent font-semibold'
                  : 'bg-background text-text border-border hover:bg-paleGreen/40'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Tags Multi-Select */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-2.5">
          Dietary Preferences
        </label>
        <div className="space-y-1.5">
          {dietaryOptions.map((tag) => {
            const isChecked = filters.dietary?.includes(tag) || false;
            return (
              <label
                key={tag}
                className="flex items-center gap-2 text-xs text-text cursor-pointer hover:text-primary transition-colors"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleDietary(tag)}
                  className="w-4 h-4 rounded text-primary focus:ring-primary border-border accent-primary"
                />
                <span>{tag}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
