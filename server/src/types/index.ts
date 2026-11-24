import { Request } from 'express';
import { Types } from 'mongoose';

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  username: string;
  email: string;
  passwordHash: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location?: string;
  followers: Types.ObjectId[];
  following: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IIngredient {
  quantity: number | string;
  unit: string;
  name: string;
  notes?: string;
}

export interface IInstruction {
  stepNumber: number;
  description: string;
  image?: string;
  duration?: number; // in minutes
}

export interface IRecipe {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  creator: Types.ObjectId | IUser;
  category: string;
  cuisine: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  ingredients: IIngredient[];
  instructions: IInstruction[];
  dietaryTags: string[];
  likes: Types.ObjectId[];
  saves: Types.ObjectId[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IComment {
  _id: Types.ObjectId;
  recipe: Types.ObjectId;
  user: Types.ObjectId | IUser;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface INewsletterSubscriber {
  _id: Types.ObjectId;
  email: string;
  subscribedAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
    email: string;
  };
}
