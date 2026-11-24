import mongoose, { Schema } from 'mongoose';
import { IRecipe } from '../types/index.js';

const IngredientSchema = new Schema(
  {
    quantity: { type: Schema.Types.Mixed, required: true },
    unit: { type: String, default: '' },
    name: { type: String, required: true, trim: true },
    notes: { type: String, default: '' },
  },
  { _id: false }
);

const InstructionSchema = new Schema(
  {
    stepNumber: { type: Number, required: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    duration: { type: Number, default: 0 },
  },
  { _id: false }
);

const RecipeSchema = new Schema<IRecipe>(
  {
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    coverImage: {
      type: String,
      required: [true, 'Cover image is required'],
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      index: true,
    },
    cuisine: {
      type: String,
      required: [true, 'Cuisine is required'],
      index: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
      index: true,
    },
    prepTime: {
      type: Number,
      required: true,
      min: 0,
    },
    cookTime: {
      type: Number,
      required: true,
      min: 0,
    },
    totalTime: {
      type: Number,
      required: true,
      min: 0,
    },
    servings: {
      type: Number,
      required: true,
      min: 1,
      default: 4,
    },
    ingredients: {
      type: [IngredientSchema],
      required: true,
      validate: [(val: any[]) => val.length > 0, 'Recipe must have at least one ingredient'],
    },
    instructions: {
      type: [InstructionSchema],
      required: true,
      validate: [(val: any[]) => val.length > 0, 'Recipe must have at least one instruction step'],
    },
    dietaryTags: [{ type: String, index: true }],
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    saves: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    published: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for full-text search across title, description, ingredients, cuisine, and category
RecipeSchema.index({
  title: 'text',
  description: 'text',
  'ingredients.name': 'text',
  cuisine: 'text',
  category: 'text',
});

export const Recipe = mongoose.model<IRecipe>('Recipe', RecipeSchema);
