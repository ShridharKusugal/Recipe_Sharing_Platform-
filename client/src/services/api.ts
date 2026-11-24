import axios from 'axios';
import { Recipe, PaginatedRecipes, Category, Comment, User, RecipeFilterState } from '../types/index.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token if stored
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('savorly_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for handling 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Optional: Clear stale token if unauthorized
      // localStorage.removeItem('savorly_token');
    }
    return Promise.reject(error);
  }
);

// --- Auth Services ---
export const authService = {
  register: async (data: any) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  },
  login: async (data: any) => {
    const res = await api.post('/auth/login', data);
    return res.data;
  },
  logout: async () => {
    const res = await api.post('/auth/logout');
    return res.data;
  },
  getMe: async () => {
    const res = await api.get('/auth/me');
    return res.data.user;
  },
  updateProfile: async (data: any) => {
    const res = await api.put('/auth/me', data);
    return res.data.user;
  },
};

// --- Recipe Services ---
export const recipeService = {
  getAll: async (filters: Partial<RecipeFilterState>): Promise<PaginatedRecipes> => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.cuisine && filters.cuisine !== 'All') params.append('cuisine', filters.cuisine);
    if (filters.difficulty && filters.difficulty !== 'All') params.append('difficulty', filters.difficulty);
    if (filters.maxTime) params.append('maxTime', filters.maxTime.toString());
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.dietary && filters.dietary.length > 0) {
      filters.dietary.forEach((d) => params.append('dietary', d));
    }

    const res = await api.get(`/recipes?${params.toString()}`);
    return res.data;
  },

  getByIdOrSlug: async (idOrSlug: string): Promise<{ recipe: Recipe; related: Recipe[] }> => {
    const res = await api.get(`/recipes/${idOrSlug}`);
    return res.data;
  },

  getFeatured: async (): Promise<Recipe> => {
    const res = await api.get('/recipes/featured');
    return res.data.recipe;
  },

  getTrending: async (limit = 8): Promise<Recipe[]> => {
    const res = await api.get(`/recipes/trending?limit=${limit}`);
    return res.data.recipes;
  },

  getCategories: async (): Promise<Category[]> => {
    const res = await api.get('/recipes/categories');
    return res.data.categories;
  },

  create: async (data: any): Promise<Recipe> => {
    const res = await api.post('/recipes', data);
    return res.data.recipe;
  },

  update: async (id: string, data: any): Promise<Recipe> => {
    const res = await api.put(`/recipes/${id}`, data);
    return res.data.recipe;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/recipes/${id}`);
  },

  toggleLike: async (id: string): Promise<{ isLiked: boolean; likesCount: number }> => {
    const res = await api.post(`/recipes/${id}/like`);
    return res.data;
  },

  toggleSave: async (id: string): Promise<{ isSaved: boolean; savesCount: number }> => {
    const res = await api.post(`/recipes/${id}/save`);
    return res.data;
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await api.post('/recipes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.url;
  },
};

// --- Comment Services ---
export const commentService = {
  getRecipeComments: async (recipeId: string): Promise<Comment[]> => {
    const res = await api.get(`/recipes/${recipeId}/comments`);
    return res.data.comments;
  },

  addComment: async (recipeId: string, content: string): Promise<Comment> => {
    const res = await api.post(`/recipes/${recipeId}/comments`, { content });
    return res.data.comment;
  },

  deleteComment: async (commentId: string): Promise<void> => {
    await api.delete(`/comments/${commentId}`);
  },
};

// --- User Services ---
export const userService = {
  getProfile: async (username: string): Promise<{ profile: User; recipes: Recipe[] }> => {
    const res = await api.get(`/users/${username}`);
    return res.data;
  },

  getMyRecipes: async (): Promise<Recipe[]> => {
    const res = await api.get('/users/me/recipes');
    return res.data.recipes;
  },

  getMySaved: async (): Promise<Recipe[]> => {
    const res = await api.get('/users/me/saved');
    return res.data.recipes;
  },

  toggleFollow: async (username: string): Promise<{ isFollowing: boolean; followersCount: number }> => {
    const res = await api.post(`/users/${username}/follow`);
    return res.data;
  },
};

// --- Newsletter Service ---
export const newsletterService = {
  subscribe: async (email: string): Promise<{ message: string }> => {
    const res = await api.post('/newsletter/subscribe', { email });
    return res.data;
  },
};

export default api;
