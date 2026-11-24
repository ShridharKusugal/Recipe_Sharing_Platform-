export interface User {
  id: string;
  _id?: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  coverImage?: string;
  bio?: string;
  location?: string;
  followersCount?: number;
  followingCount?: number;
  recipeCount?: number;
  isFollowing?: boolean;
  isSelf?: boolean;
  createdAt?: string;
}

export interface Ingredient {
  quantity: number | string;
  unit: string;
  name: string;
  notes?: string;
}

export interface Instruction {
  stepNumber: number;
  description: string;
  image?: string;
  duration?: number;
}

export interface Recipe {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  creator: {
    _id: string;
    id?: string;
    name: string;
    username: string;
    avatar: string;
    bio?: string;
    location?: string;
  };
  category: string;
  cuisine: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  ingredients: Ingredient[];
  instructions: Instruction[];
  dietaryTags: string[];
  likesCount: number;
  savesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  recipe: string;
  user: {
    _id: string;
    name: string;
    username: string;
    avatar: string;
  };
  content: string;
  createdAt: string;
}

export interface Category {
  name: string;
  image: string;
  description: string;
  count: number;
}

export interface RecipeFilterState {
  search: string;
  category: string;
  cuisine: string;
  difficulty: string;
  dietary: string[];
  maxTime?: number;
  sort: string;
  page: number;
  limit: number;
}

export interface PaginatedRecipes {
  success: boolean;
  count: number;
  total: number;
  page: number;
  totalPages: number;
  recipes: Recipe[];
}
