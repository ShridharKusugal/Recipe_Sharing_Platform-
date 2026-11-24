import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Button } from './Button.js';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No recipes found',
  description = 'Try adjusting your search terms or filters to find what you are craving.',
  actionLabel,
  onAction,
  icon,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-surface rounded-2xl border border-border border-dashed my-6">
      <div className="w-16 h-16 rounded-full bg-paleGreen flex items-center justify-center text-primary mb-4 shadow-sm">
        {icon || <UtensilsCrossed className="w-8 h-8" />}
      </div>
      <h3 className="font-serif text-xl font-bold text-darkGreen mb-2">{title}</h3>
      <p className="text-text-muted max-w-md text-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="md">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
