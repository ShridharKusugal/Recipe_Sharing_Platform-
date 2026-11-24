import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterSidebar } from './FilterSidebar.js';
import { RecipeFilterState } from '../../types/index.js';
import { X, SlidersHorizontal } from 'lucide-react';
import { Button } from '../ui/Button.js';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: RecipeFilterState;
  onFilterChange: (updates: Partial<RecipeFilterState>) => void;
  onResetFilters: () => void;
  resultsCount: number;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onResetFilters,
  resultsCount,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-darkGreen/50 backdrop-blur-sm"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-full max-w-sm bg-surface p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary" />
                  <h3 className="font-serif font-bold text-lg text-darkGreen">Filters</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full text-text-muted hover:text-text hover:bg-paleGreen/40"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <FilterSidebar
                filters={filters}
                onFilterChange={onFilterChange}
                onResetFilters={onResetFilters}
              />
            </div>

            <div className="pt-4 border-t border-border mt-4">
              <Button onClick={onClose} variant="primary" fullWidth size="md">
                Show {resultsCount} Recipes
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
