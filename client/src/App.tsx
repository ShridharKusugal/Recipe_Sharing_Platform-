import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout.js';
import { HomePage } from './pages/HomePage.js';
import { DiscoverPage } from './pages/DiscoverPage.js';
import { RecipesPage } from './pages/RecipesPage.js';
import { CategoriesPage } from './pages/CategoriesPage.js';
import { CommunityPage } from './pages/CommunityPage.js';
import { RecipeDetailsPage } from './pages/RecipeDetailsPage.js';
import { CreateRecipePage } from './pages/CreateRecipePage.js';
import { ProfilePage } from './pages/ProfilePage.js';
import { SavedRecipesPage } from './pages/SavedRecipesPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="recipes/:id" element={<RecipeDetailsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="create-recipe" element={<CreateRecipePage />} />
          <Route path="profile/:username" element={<ProfilePage />} />
          <Route path="saved" element={<SavedRecipesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
