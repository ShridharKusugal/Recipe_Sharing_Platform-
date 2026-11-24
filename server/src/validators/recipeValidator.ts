import { z } from 'zod';

const ingredientItemSchema = z.object({
  quantity: z.union([z.number(), z.string()]),
  unit: z.string().optional().default(''),
  name: z.string().min(1, 'Ingredient name is required'),
  notes: z.string().optional().default(''),
});

const instructionItemSchema = z.object({
  stepNumber: z.number().int().positive(),
  description: z.string().min(3, 'Instruction text is required'),
  image: z.string().optional().default(''),
  duration: z.number().optional().default(0),
});

export const createRecipeSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(120),
    description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
    coverImage: z.string().min(1, 'Cover image is required'),
    category: z.string().min(1, 'Category is required'),
    cuisine: z.string().min(1, 'Cuisine is required'),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).default('Medium'),
    prepTime: z.number().min(0, 'Prep time must be 0 or more'),
    cookTime: z.number().min(0, 'Cook time must be 0 or more'),
    servings: z.number().min(1, 'Servings must be at least 1'),
    ingredients: z.array(ingredientItemSchema).min(1, 'At least one ingredient is required'),
    instructions: z.array(instructionItemSchema).min(1, 'At least one instruction step is required'),
    dietaryTags: z.array(z.string()).optional().default([]),
    published: z.boolean().optional().default(true),
  }),
});

export const updateRecipeSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(120).optional(),
    description: z.string().min(10).max(1000).optional(),
    coverImage: z.string().optional(),
    category: z.string().optional(),
    cuisine: z.string().optional(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
    prepTime: z.number().min(0).optional(),
    cookTime: z.number().min(0).optional(),
    servings: z.number().min(1).optional(),
    ingredients: z.array(ingredientItemSchema).min(1).optional(),
    instructions: z.array(instructionItemSchema).min(1).optional(),
    dietaryTags: z.array(z.string()).optional(),
    published: z.boolean().optional(),
  }),
});
