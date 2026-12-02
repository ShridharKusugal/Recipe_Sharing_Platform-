import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Instruction, Ingredient } from '../../types/index.js';
import { Button } from '../ui/Button.js';
import { X, ArrowLeft, ArrowRight, List, Clock, Sparkles, Camera } from 'lucide-react';

interface CookingModeProps {
  isOpen: boolean;
  onClose: () => void;
  recipeTitle: string;
  coverImage?: string;
  instructions: Instruction[];
  ingredients: Ingredient[];
}

export const CookingMode: React.FC<CookingModeProps> = ({
  isOpen,
  onClose,
  recipeTitle,
  coverImage,
  instructions,
  ingredients,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isIngredientsDrawerOpen, setIsIngredientsDrawerOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [currentStepIndex, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setCurrentStepIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStepIndex, instructions.length]);

  const totalSteps = instructions.length;
  const currentStep = instructions[currentStepIndex];
  const isLastStep = currentStepIndex === totalSteps - 1;

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      // Fire confetti celebration on completion!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col justify-between">
      {/* Top Bar */}
      <header className="px-6 py-4 border-b border-border bg-surface/90 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-full bg-darkGreen text-white text-xs font-bold uppercase tracking-wider">
            Cooking Mode
          </span>
          <h2 className="font-serif font-bold text-darkGreen text-base sm:text-lg line-clamp-1 max-w-md">
            {recipeTitle}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Toggle Ingredients Drawer */}
          <button
            onClick={() => setIsIngredientsDrawerOpen(!isIngredientsDrawerOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs font-semibold text-text hover:bg-paleGreen/50 transition-colors"
          >
            <List className="w-3.5 h-3.5 text-primary" />
            <span>Ingredients</span>
          </button>

          {/* Exit Cooking Mode */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-text-muted hover:text-text hover:bg-stone-200 transition-colors"
            title="Exit Cooking Mode (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Focus Step Area */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-12 relative overflow-y-auto">
        {(() => {
          const stepImage = !imgError && currentStep?.image ? currentStep.image : coverImage;
          return (
            <div className={`${stepImage ? 'max-w-5xl' : 'max-w-3xl text-center'} w-full mx-auto`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStepIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className={
                    stepImage
                      ? 'grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center'
                      : 'space-y-6 text-center'
                  }
                >
                  {/* Step Visual Guide Image */}
                  {stepImage && (
                    <div className="md:col-span-6">
                      <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-border bg-stone-100 shadow-soft-lg">
                        <img
                          src={stepImage}
                          alt={`${recipeTitle} - Step ${currentStep?.stepNumber || currentStepIndex + 1}`}
                          onError={() => {
                            if (currentStep?.image && stepImage === currentStep.image && coverImage) {
                              setImgError(true);
                            }
                          }}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/45 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm border border-border/80 text-xs font-semibold text-darkGreen shadow-sm">
                          <Camera className="w-3.5 h-3.5 text-primary" />
                          <span>
                            {!imgError && currentStep?.image
                              ? `Step ${currentStep?.stepNumber || currentStepIndex + 1} Visual Guide`
                              : 'Dish Reference'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step Text & Metadata */}
                  <div className={`${stepImage ? 'md:col-span-6 text-center md:text-left' : ''} space-y-6`}>
                    {/* Step Pill */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paleGreen text-darkGreen font-serif font-bold text-sm sm:text-base border border-primary/20 shadow-sm">
                      <span>Step {currentStep?.stepNumber || currentStepIndex + 1} of {totalSteps}</span>
                    </div>

                    {/* Large instruction text */}
                    <h3
                      className={`font-serif font-bold text-darkGreen leading-snug tracking-tight ${
                        stepImage
                          ? 'text-2xl sm:text-3xl lg:text-4xl'
                          : 'text-2xl sm:text-4xl lg:text-5xl px-4'
                      }`}
                    >
                      "{currentStep?.description}"
                    </h3>

                    {currentStep?.duration && currentStep.duration > 0 ? (
                      <div className="inline-flex items-center gap-2 text-sm text-text-muted font-medium bg-surface px-4 py-2 rounded-full border border-border shadow-soft">
                        <Clock className="w-4 h-4 text-accent" />
                        <span>Estimated step duration: {currentStep.duration} minutes</span>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          );
        })()}

        {/* Slide-out Ingredients Drawer inside Cooking Mode */}
        <AnimatePresence>
          {isIngredientsDrawerOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 right-0 w-full max-w-sm bg-surface border-l border-border p-6 shadow-2xl z-20 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <h4 className="font-serif font-bold text-lg text-darkGreen">Ingredients Reference</h4>
                  <button
                    onClick={() => setIsIngredientsDrawerOpen(false)}
                    className="p-1 rounded-full text-text-muted hover:text-text"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <ul className="space-y-2 text-sm">
                  {ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 py-1.5 border-b border-border/50">
                      <span className="font-bold text-darkGreen">
                        {ing.quantity} {ing.unit}
                      </span>
                      <span className="text-text">{ing.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Controls & Progress */}
      <footer className="px-6 py-6 border-t border-border bg-surface/90 backdrop-blur-md">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Progress bar */}
          <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${((currentStepIndex + 1) / totalSteps) * 100}%` }}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <Button
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              variant="outline"
              size="lg"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>Previous</span>
            </Button>

            <span className="text-xs text-text-muted hidden sm:inline-block">
              Use <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-[10px]">Space</kbd> or{' '}
              <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-[10px]">Arrow</kbd> keys to navigate
            </span>

            {isLastStep ? (
              <Button onClick={handleNext} variant="accent" size="lg">
                <Sparkles className="w-4 h-4 mr-2" />
                <span>Finish Cooking!</span>
              </Button>
            ) : (
              <Button onClick={handleNext} variant="primary" size="lg">
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
