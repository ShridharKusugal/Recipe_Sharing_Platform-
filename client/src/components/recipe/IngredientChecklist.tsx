import React, { useState } from 'react';
import { Ingredient } from '../../types/index.js';
import { Minus, Plus, RotateCcw, CheckCircle2 } from 'lucide-react';

interface IngredientChecklistProps {
  initialServings: number;
  ingredients: Ingredient[];
  recipeId: string;
}

export const IngredientChecklist: React.FC<IngredientChecklistProps> = ({
  initialServings,
  ingredients,
  recipeId,
}) => {
  const [servings, setServings] = useState<number>(initialServings || 4);
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`savorly_chk_${recipeId}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleItem = (index: number) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [index]: !prev[index] };
      try {
        localStorage.setItem(`savorly_chk_${recipeId}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedMap({});
    try {
      localStorage.removeItem(`savorly_chk_${recipeId}`);
    } catch {}
  };

  const adjustServings = (delta: number) => {
    setServings((prev) => Math.max(1, prev + delta));
  };

  // Proportionally scale numeric quantities
  const scaleQuantity = (qty: number | string): string => {
    if (typeof qty === 'number' || (!isNaN(Number(qty)) && qty !== '')) {
      const num = Number(qty);
      const ratio = servings / (initialServings || 1);
      const scaled = num * ratio;
      // Round nicely
      return scaled % 1 === 0 ? scaled.toString() : scaled.toFixed(1).replace(/\.0$/, '');
    }
    return qty.toString();
  };

  const totalCount = ingredients.length;
  const checkedCount = Object.values(checkedMap).filter(Boolean).length;
  const progressPercent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8 shadow-soft space-y-6">
      {/* Header & Serving Adjuster */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-4">
        <div>
          <h3 className="font-serif text-2xl font-bold text-darkGreen">Ingredients</h3>
          <p className="text-xs text-text-muted mt-0.5">Check off items as you prep your mise en place</p>
        </div>

        {/* Servings Scaler */}
        <div className="flex items-center gap-3 bg-background border border-border px-3.5 py-1.5 rounded-full self-start sm:self-auto">
          <span className="text-xs font-semibold text-text-muted">Servings:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => adjustServings(-1)}
              disabled={servings <= 1}
              className="w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-darkGreen hover:bg-paleGreen disabled:opacity-40 transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-bold text-sm text-darkGreen w-5 text-center">{servings}</span>
            <button
              onClick={() => adjustServings(1)}
              className="w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-darkGreen hover:bg-paleGreen transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Counter & Bar */}
      <div>
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="text-darkGreen flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            {checkedCount} of {totalCount} ingredients ready
          </span>
          {checkedCount > 0 && (
            <button
              onClick={resetChecklist}
              className="flex items-center gap-1 text-accent hover:text-accent-hover transition-colors font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
        <div className="w-full h-2 bg-stone-200/70 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Checklist items */}
      <ul className="space-y-3 pt-1">
        {ingredients.map((item, idx) => {
          const isChecked = checkedMap[idx] || false;
          return (
            <li
              key={idx}
              onClick={() => toggleItem(idx)}
              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all cursor-pointer select-none ${
                isChecked
                  ? 'bg-paleGreen/30 text-text-muted line-through'
                  : 'hover:bg-background text-text'
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => {}} // Handled by li click
                className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-border accent-primary shrink-0 pointer-events-none"
              />
              <div className="flex-1 text-sm leading-relaxed">
                <span className="font-semibold text-darkGreen">
                  {scaleQuantity(item.quantity)} {item.unit}{' '}
                </span>
                <span>{item.name}</span>
                {item.notes && (
                  <span className="text-xs text-text-muted italic ml-1">({item.notes})</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
