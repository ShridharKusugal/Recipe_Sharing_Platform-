import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout.js';
import { HomePage } from './pages/HomePage.js';
import { DiscoverPage } from './pages/DiscoverPage.js';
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
          <Route path="recipes" element={<DiscoverPage />} />
          <Route path="recipes/:id" element={<RecipeDetailsPage />} />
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
