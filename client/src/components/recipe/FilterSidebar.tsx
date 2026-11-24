import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RecipeFilterState } from '../../types/index.js';
import {
  RotateCcw,
  ChevronDown,
  Utensils,
  Globe,
  Clock,
  ChefHat,
  Leaf,
  Check,
  ChevronsUpDown,
} from 'lucide-react';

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
  // Track open/collapsed state for each menu section
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    category: true,
    cuisine: true,
    time: true,
    difficulty: true,
    dietary: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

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

  const allOpen = Object.values(openSections).every(Boolean);

  const toggleAll = () => {
    const nextState = !allOpen;
    setOpenSections({
      category: nextState,
      cuisine: nextState,
      time: nextState,
      difficulty: nextState,
      dietary: nextState,
    });
  };

  return (
    <aside className="w-full bg-surface p-5 sm:p-6 rounded-2xl border border-border shadow-soft space-y-4">
      {/* Header with Title, Expand/Collapse & Reset */}
      <div className="flex items-center justify-between pb-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <h3 className="font-serif font-bold text-xl text-darkGreen">Filter Recipes</h3>
          <button
            type="button"
            onClick={toggleAll}
            className="p-1 text-text-muted hover:text-darkGreen transition-colors rounded-md"
            title={allOpen ? 'Collapse all sections' : 'Expand all sections'}
          >
            <ChevronsUpDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {hasActiveFilters && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onResetFilters}
            className="flex items-center gap-1.5 text-xs text-accent hover:text-accent-hover font-semibold transition-colors bg-accent-light px-2.5 py-1 rounded-full"
          >
            <motion.div whileHover={{ rotate: -180 }} transition={{ duration: 0.3 }}>
              <RotateCcw className="w-3.5 h-3.5" />
            </motion.div>
            <span>Reset All</span>
          </motion.button>
        )}
      </div>

      {/* 1. Category Section */}
      <div className="border-b border-border/60 pb-3.5">
        <button
          type="button"
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between py-1 text-left group focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-paleGreen text-darkGreen group-hover:scale-105 transition-transform">
              <Utensils className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-darkGreen">
              Category
            </span>
            {filters.category !== 'All' && (
              <span className="text-[11px] font-semibold bg-primary text-white px-2 py-0.5 rounded-full">
                {filters.category}
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: openSections.category ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-text-muted group-hover:text-darkGreen"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {openSections.category && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 pt-3 pb-1">
                {categories.map((cat) => {
                  const isSelected = filters.category === cat;
                  return (
                    <motion.button
                      key={cat}
                      layout
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onFilterChange({ category: cat, page: 1 })}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                        isSelected
                          ? 'bg-primary text-white border-primary font-semibold shadow-sm'
                          : 'bg-background text-text border-border hover:bg-paleGreen/40'
                      }`}
                    >
                      {cat}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Cuisine Section */}
      <div className="border-b border-border/60 pb-3.5">
        <button
          type="button"
          onClick={() => toggleSection('cuisine')}
          className="w-full flex items-center justify-between py-1 text-left group focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-paleGreen text-darkGreen group-hover:scale-105 transition-transform">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-darkGreen">
              Cuisine
            </span>
            {filters.cuisine !== 'All' && (
              <span className="text-[11px] font-semibold bg-darkGreen text-white px-2 py-0.5 rounded-full">
                {filters.cuisine}
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: openSections.cuisine ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-text-muted group-hover:text-darkGreen"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {openSections.cuisine && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 pt-3 pb-1">
                {cuisines.map((c) => {
                  const isSelected = filters.cuisine === c;
                  return (
                    <motion.button
                      key={c}
                      layout
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onFilterChange({ cuisine: c, page: 1 })}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                        isSelected
                          ? 'bg-darkGreen text-white border-darkGreen font-semibold shadow-sm'
                          : 'bg-background text-text border-border hover:bg-paleGreen/40'
                      }`}
                    >
                      {c}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Max Cooking Time Section */}
      <div className="border-b border-border/60 pb-3.5">
        <button
          type="button"
          onClick={() => toggleSection('time')}
          className="w-full flex items-center justify-between py-1 text-left group focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-paleGreen text-darkGreen group-hover:scale-105 transition-transform">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-darkGreen">
              Max Cooking Time
            </span>
            {filters.maxTime && (
              <span className="text-[11px] font-semibold bg-accent-light text-accent px-2 py-0.5 rounded-full">
                ≤ {filters.maxTime}m
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: openSections.time ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-text-muted group-hover:text-darkGreen"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {openSections.time && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-1.5 pt-3 pb-1">
                {timeOptions.map((opt) => {
                  const isChecked = filters.maxTime === opt.value;
                  return (
                    <motion.label
                      key={opt.label}
                      whileHover={{ x: 2 }}
                      className={`flex items-center gap-2.5 p-2 rounded-xl text-xs cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-paleGreen/50 text-darkGreen font-semibold'
                          : 'text-text hover:bg-background'
                      }`}
                    >
                      <input
                        type="radio"
                        name="maxTime"
                        checked={isChecked}
                        onChange={() => onFilterChange({ maxTime: opt.value, page: 1 })}
                        className="w-4 h-4 text-primary focus:ring-primary border-border accent-primary"
                      />
                      <span>{opt.label}</span>
                    </motion.label>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Difficulty Section */}
      <div className="border-b border-border/60 pb-3.5">
        <button
          type="button"
          onClick={() => toggleSection('difficulty')}
          className="w-full flex items-center justify-between py-1 text-left group focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-paleGreen text-darkGreen group-hover:scale-105 transition-transform">
              <ChefHat className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-darkGreen">
              Difficulty
            </span>
            {filters.difficulty !== 'All' && (
              <span className="text-[11px] font-semibold bg-accent text-white px-2 py-0.5 rounded-full">
                {filters.difficulty}
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: openSections.difficulty ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-text-muted group-hover:text-darkGreen"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {openSections.difficulty && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-2 pt-3 pb-1">
                {difficulties.map((diff) => {
                  const isSelected = filters.difficulty === diff;
                  return (
                    <motion.button
                      key={diff}
                      layout
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onFilterChange({ difficulty: diff, page: 1 })}
                      className={`text-xs py-2 px-3 rounded-xl border text-center transition-all ${
                        isSelected
                          ? 'bg-accent text-white border-accent font-semibold shadow-sm'
                          : 'bg-background text-text border-border hover:bg-paleGreen/40'
                      }`}
                    >
                      {diff}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 5. Dietary Preferences Section */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection('dietary')}
          className="w-full flex items-center justify-between py-1 text-left group focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-paleGreen text-darkGreen group-hover:scale-105 transition-transform">
              <Leaf className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-darkGreen">
              Dietary Preferences
            </span>
            {filters.dietary && filters.dietary.length > 0 && (
              <span className="text-[11px] font-semibold bg-primary text-white px-2 py-0.5 rounded-full">
                {filters.dietary.length}
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: openSections.dietary ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-text-muted group-hover:text-darkGreen"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {openSections.dietary && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-1.5 pt-3 pb-1">
                {dietaryOptions.map((tag) => {
                  const isChecked = filters.dietary?.includes(tag) || false;
                  return (
                    <motion.label
                      key={tag}
                      whileHover={{ x: 2 }}
                      className={`flex items-center justify-between p-2 rounded-xl text-xs cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-paleGreen/40 text-darkGreen font-semibold'
                          : 'text-text hover:bg-background'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDietary(tag)}
                          className="w-4 h-4 rounded text-primary focus:ring-primary border-border accent-primary"
                        />
                        <span>{tag}</span>
                      </div>
                      {isChecked && <Check className="w-3.5 h-3.5 text-primary" />}
                    </motion.label>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
};
