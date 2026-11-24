import React from 'react';
import { Instruction } from '../../types/index.js';
import { Clock, Play, Utensils } from 'lucide-react';
import { Button } from '../ui/Button.js';

interface CookingInstructionsProps {
  instructions: Instruction[];
  onOpenCookingMode: () => void;
}

export const CookingInstructions: React.FC<CookingInstructionsProps> = ({
  instructions,
  onOpenCookingMode,
}) => {
  return (
    <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8 shadow-soft space-y-6">
      {/* Header with Cooking Mode Launch button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-4">
        <div>
          <h3 className="font-serif text-2xl font-bold text-darkGreen">Preparation Steps</h3>
          <p className="text-xs text-text-muted mt-0.5">Follow step by step for culinary perfection</p>
        </div>

        <Button onClick={onOpenCookingMode} variant="dark" size="sm" className="self-start sm:self-auto shadow-sm">
          <Play className="w-3.5 h-3.5 fill-current mr-1.5" />
          <span>Start Cooking Mode</span>
        </Button>
      </div>

      {/* Steps List */}
      <div className="space-y-6">
        {instructions.map((step) => (
          <div key={step.stepNumber} className="flex gap-4 sm:gap-6 group">
            {/* Step Number Circle */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-paleGreen text-darkGreen flex items-center justify-center font-serif font-bold text-base sm:text-lg shrink-0 shadow-sm border border-primary/20">
              {step.stepNumber}
            </div>

            {/* Description & Duration */}
            <div className="flex-1 space-y-3 pt-0.5">
              <p className="text-sm sm:text-base text-text leading-relaxed">
                {step.description}
              </p>

              {step.duration && step.duration > 0 ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background border border-border text-xs font-medium text-text-muted">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>Est. time: {step.duration} mins</span>
                </div>
              ) : null}

              {step.image && (
                <div className="mt-2 rounded-xl overflow-hidden max-w-md border border-border shadow-soft">
                  <img src={step.image} alt={`Step ${step.stepNumber}`} className="w-full h-auto object-cover" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
