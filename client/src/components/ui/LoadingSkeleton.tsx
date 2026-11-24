import React from 'react';

export const RecipeCardSkeleton: React.FC = () => {
  return (
    <div className="bg-surface rounded-2xl border border-border overflow-hidden shadow-soft flex flex-col shimmer-mask">
      <div className="w-full aspect-[4/3] bg-stone-200/70" />
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-center justify-between">
          <div className="h-4 w-20 bg-stone-200/70 rounded-full" />
          <div className="h-4 w-12 bg-stone-200/70 rounded-full" />
        </div>
        <div className="h-6 w-3/4 bg-stone-200/80 rounded-md" />
        <div className="h-4 w-full bg-stone-200/50 rounded-md" />
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-stone-200/80" />
            <div className="h-3 w-16 bg-stone-200/70 rounded-md" />
          </div>
          <div className="h-4 w-10 bg-stone-200/70 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export const RecipeGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <RecipeCardSkeleton key={i} />
      ))}
    </div>
  );
};
