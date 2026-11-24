import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { IngredientChecklist } from '../components/recipe/IngredientChecklist.js';
import { RecipeSearch } from '../components/recipe/RecipeSearch.js';
import { AuthProvider } from '../context/AuthContext.js';
import { ToastProvider } from '../context/ToastContext.js';
import { Recipe } from '../types/index.js';

const mockRecipe: Recipe = {
  _id: 'recipe-123',
  title: 'Crispy Masala Dosa with Spiced Potato',
  slug: 'crispy-masala-dosa',
  description: 'Golden paper-thin crepes stuffed with fragrant mustard-seed mashed potatoes.',
  coverImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976',
  creator: {
    _id: 'user-456',
    name: 'Arjun Sharma',
    username: 'arjun_cooks',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
  },
  category: 'Breakfast',
  cuisine: 'Indian',
  difficulty: 'Medium',
  prepTime: 20,
  cookTime: 25,
  totalTime: 45,
  servings: 4,
  ingredients: [
    { quantity: 2, unit: 'cups', name: 'Dosa Batter' },
    { quantity: 4, unit: 'medium', name: 'Potatoes' },
  ],
  instructions: [
    { stepNumber: 1, description: 'Spread batter on hot pan.' },
  ],
  dietaryTags: ['Vegetarian', 'Vegan'],
  likesCount: 24,
  savesCount: 8,
  isLiked: false,
  isSaved: false,
  published: true,
  createdAt: '2026-11-20T10:00:00.000Z',
  updatedAt: '2026-11-20T10:00:00.000Z',
};

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>{ui}</ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Frontend Component Tests', () => {
  describe('RecipeCard Component', () => {
    it('renders recipe title, creator, category, and cook time correctly', () => {
      renderWithProviders(<RecipeCard recipe={mockRecipe} />);

      expect(screen.getByText('Crispy Masala Dosa with Spiced Potato')).toBeInTheDocument();
      expect(screen.getByText('Arjun Sharma')).toBeInTheDocument();
      expect(screen.getByText('Breakfast')).toBeInTheDocument();
      expect(screen.getByText('45 mins')).toBeInTheDocument();
      expect(screen.getByText('24')).toBeInTheDocument();
    });

    it('has like and save buttons with accessible labels', () => {
      renderWithProviders(<RecipeCard recipe={mockRecipe} />);

      const likeBtn = screen.getByLabelText('Like');
      const saveBtn = screen.getByLabelText('Save recipe');

      expect(likeBtn).toBeInTheDocument();
      expect(saveBtn).toBeInTheDocument();
    });
  });

  describe('IngredientChecklist Component', () => {
    const mockIngredients = [
      { quantity: 2, unit: 'cups', name: 'Dosa Batter' },
      { quantity: 4, unit: 'medium', name: 'Potatoes' },
    ];

    it('renders all ingredients with quantities and names', () => {
      render(
        <IngredientChecklist
          initialServings={4}
          ingredients={mockIngredients}
          recipeId="recipe-123"
        />
      );

      expect(screen.getByText('2 cups')).toBeInTheDocument();
      expect(screen.getByText('Dosa Batter')).toBeInTheDocument();
      expect(screen.getByText('4 medium')).toBeInTheDocument();
      expect(screen.getByText('Potatoes')).toBeInTheDocument();
    });

    it('toggles ingredient checked state and updates progress counter', () => {
      render(
        <IngredientChecklist
          initialServings={4}
          ingredients={mockIngredients}
          recipeId="recipe-test-toggle"
        />
      );

      expect(screen.getByText('0 of 2 ingredients ready')).toBeInTheDocument();

      const items = screen.getAllByRole('checkbox');
      fireEvent.click(items[0]);

      expect(screen.getByText('1 of 2 ingredients ready')).toBeInTheDocument();
    });
  });

  describe('RecipeSearch Component', () => {
    it('calls onSearchChange when user types', async () => {
      const handleSearch = vi.fn();
      render(<RecipeSearch onSearchChange={handleSearch} />);

      const input = screen.getByPlaceholderText(/search recipes/i);
      fireEvent.change(input, { target: { value: 'Dosa' } });

      // Debounce wait
      await new Promise((resolve) => setTimeout(resolve, 400));
      expect(handleSearch).toHaveBeenCalledWith('Dosa');
    });
  });
});
