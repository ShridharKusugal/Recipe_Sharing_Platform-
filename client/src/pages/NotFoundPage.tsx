import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.js';
import { Utensils } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="text-center space-y-4 max-w-md">
        <div className="w-16 h-16 rounded-full bg-paleGreen text-primary flex items-center justify-center mx-auto">
          <Utensils className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-5xl font-bold text-darkGreen">404</h1>
        <h2 className="font-serif text-2xl font-bold text-darkGreen">Recipe Not on the Menu</h2>
        <p className="text-sm text-text-muted">
          The page you are looking for may have been moved, renamed, or is currently simmering in our
          test kitchen.
        </p>
        <div className="pt-2">
          <Link to="/">
            <Button variant="primary" size="md">
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
