import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { recipeService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { useToast } from '../context/ToastContext.js';
import { Button } from '../components/ui/Button.js';
import { Badge } from '../components/ui/Badge.js';
import {
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Clock,
  Users,
  Image as ImageIcon,
} from 'lucide-react';

export const CreateRecipePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [category, setCategory] = useState('Dinner');
  const [cuisine, setCuisine] = useState('Italian');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [prepTime, setPrepTime] = useState<number>(20);
  const [cookTime, setCookTime] = useState<number>(25);
  const [servings, setServings] = useState<number>(4);

  // Ingredients State
  const [ingredients, setIngredients] = useState<
    { quantity: string; unit: string; name: string; notes: string }[]
  >([
    { quantity: '2', unit: 'tbsp', name: 'Extra Virgin Olive Oil', notes: '' },
    { quantity: '3', unit: 'cloves', name: 'Garlic', notes: 'Minced' },
    { quantity: '1', unit: 'pinch', name: 'Sea Salt', notes: 'To taste' },
  ]);

  // Instructions State
  const [instructions, setInstructions] = useState<
    { stepNumber: number; description: string; duration: number; image?: string }[]
  >([
    { stepNumber: 1, description: 'Heat olive oil in a wide heavy skillet over medium flame.', duration: 3, image: '' },
    { stepNumber: 2, description: 'Add minced garlic and saute until aromatic without burning.', duration: 2, image: '' },
  ]);

  // Dietary Tags
  const [dietaryTags, setDietaryTags] = useState<string[]>(['Vegetarian']);

  const categories = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Dessert',
    'Vegan',
    'Vegetarian',
    'Healthy',
    'Quick Meals',
    'Baking',
    'Snacks',
  ];

  const cuisines = [
    'Indian',
    'Italian',
    'Mexican',
    'Asian',
    'Mediterranean',
    'American',
    'Other',
  ];

  const availableDietary = [
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Dairy-Free',
    'High-Protein',
    'Healthy',
    'Quick Meal',
  ];

  // Image File Upload Handler
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingImage(true);
      const url = await recipeService.uploadImage(file);
      setCoverImage(url);
      showToast('Image uploaded successfully!', 'success');
    } catch {
      showToast('Could not upload image. Please try pasting an image URL instead.', 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Ingredient Helpers
  const addIngredient = () => {
    setIngredients((prev) => [...prev, { quantity: '1', unit: 'cup', name: '', notes: '' }]);
  };

  const updateIngredient = (index: number, field: string, val: string) => {
    setIngredients((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: val } : item))
    );
  };

  const removeIngredient = (index: number) => {
    if (ingredients.length <= 1) {
      showToast('A recipe needs at least one ingredient.', 'info');
      return;
    }
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  };

  // Instruction Helpers
  const addInstruction = () => {
    setInstructions((prev) => [
      ...prev,
      { stepNumber: prev.length + 1, description: '', duration: 5, image: '' },
    ]);
  };

  const handleStepImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await recipeService.uploadImage(file);
      updateInstruction(index, 'image', url);
      showToast(`Step ${index + 1} photo uploaded!`, 'success');
    } catch {
      showToast('Could not upload step photo. Try pasting an image URL instead.', 'error');
    }
  };

  const updateInstruction = (index: number, field: string, val: any) => {
    setInstructions((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: val } : item))
    );
  };

  const removeInstruction = (index: number) => {
    if (instructions.length <= 1) {
      showToast('A recipe needs at least one instruction step.', 'info');
      return;
    }
    setInstructions((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((step, idx) => ({ ...step, stepNumber: idx + 1 }))
    );
  };

  const toggleDietaryTag = (tag: string) => {
    setDietaryTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Step Validation
  const validateStep = (step: number) => {
    if (step === 1) {
      if (!title.trim() || title.length < 3) {
        showToast('Please provide a title with at least 3 characters.', 'error');
        return false;
      }
      if (!description.trim() || description.length < 10) {
        showToast('Please provide a description with at least 10 characters.', 'error');
        return false;
      }
      if (!coverImage.trim()) {
        showToast('Please upload or provide a cover image URL.', 'error');
        return false;
      }
    }
    if (step === 2) {
      const emptyIng = ingredients.some((ing) => !ing.name.trim());
      if (emptyIng) {
        showToast('Please fill in names for all ingredients or remove empty rows.', 'error');
        return false;
      }
    }
    if (step === 3) {
      const emptyStep = instructions.some((s) => !s.description.trim());
      if (emptyStep) {
        showToast('Please enter description text for all instruction steps.', 'error');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(5, prev + 1));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  // Submit Recipe
  const handlePublish = async (isDraft = false) => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        title: title.trim(),
        description: description.trim(),
        coverImage: coverImage.trim(),
        category,
        cuisine,
        difficulty,
        prepTime: Number(prepTime) || 0,
        cookTime: Number(cookTime) || 0,
        servings: Number(servings) || 4,
        ingredients: ingredients.map((i) => ({
          quantity: i.quantity,
          unit: i.unit.trim(),
          name: i.name.trim(),
          notes: i.notes.trim(),
        })),
        instructions: instructions.map((s, idx) => ({
          stepNumber: idx + 1,
          description: s.description.trim(),
          duration: Number(s.duration) || 0,
        })),
        dietaryTags,
        published: !isDraft,
      };

      const newRecipe = await recipeService.create(payload);

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
      });

      showToast(isDraft ? 'Recipe draft saved!' : 'Recipe published to community!', 'success');
      navigate(`/recipes/${newRecipe.slug || newRecipe._id}`);
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Could not save recipe.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const wizardSteps = [
    { num: 1, label: 'Basics' },
    { num: 2, label: 'Ingredients' },
    { num: 3, label: 'Steps' },
    { num: 4, label: 'Tags' },
    { num: 5, label: 'Preview' },
  ];

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-accent">
            Culinary Creation Studio
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen">
            Share Your Recipe
          </h1>
          <p className="text-xs sm:text-sm text-text-muted">
            Inspire home cooks around the world with your personal culinary story and technique.
          </p>
        </div>

        {/* Wizard Step Indicator */}
        <div className="bg-surface rounded-2xl border border-border p-4 shadow-soft">
          <div className="flex items-center justify-between">
            {wizardSteps.map((step, idx) => {
              const isPassed = currentStep > step.num;
              const isCurrent = currentStep === step.num;
              return (
                <React.Fragment key={step.num}>
                  <div className="flex flex-col items-center gap-1.5 cursor-pointer" onClick={() => setCurrentStep(step.num)}>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                        isPassed
                          ? 'bg-primary text-white'
                          : isCurrent
                          ? 'bg-accent text-white ring-4 ring-accent/20'
                          : 'bg-background text-text-muted border border-border'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                    </div>
                    <span
                      className={`text-[11px] font-semibold hidden sm:block ${
                        isCurrent ? 'text-darkGreen' : 'text-text-muted'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < wizardSteps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 transition-colors ${
                        currentStep > step.num ? 'bg-primary' : 'bg-stone-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-surface rounded-3xl border border-border p-6 sm:p-10 shadow-soft-lg">
          {/* STEP 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-darkGreen pb-2 border-b border-border">
                Step 1: Recipe Essentials
              </h2>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                  Recipe Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Blistered Cherry Tomato & Ricotta Galette"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                  Short Story / Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What makes this dish memorable? Describe its aromas, texture, and origin..."
                  className="w-full p-4 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>

              {/* Cover Image Upload / URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                  Cover Image *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* File upload option */}
                  <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border hover:border-primary rounded-2xl bg-background cursor-pointer transition-colors group">
                    <Upload className="w-8 h-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-darkGreen">
                      {isUploadingImage ? 'Uploading image...' : 'Upload Image from Device'}
                    </span>
                    <span className="text-[11px] text-text-muted mt-0.5">PNG, JPG, WEBP up to 5MB</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      disabled={isUploadingImage}
                      className="hidden"
                    />
                  </label>

                  {/* Or Direct URL Input */}
                  <div className="space-y-3">
                    <span className="text-xs text-text-muted font-medium">Or paste an Image URL:</span>
                    <input
                      type="url"
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3 py-2.5 bg-background border border-border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                    {coverImage && (
                      <div className="relative aspect-video rounded-xl overflow-hidden border border-border shadow-soft bg-stone-100">
                        <img src={coverImage} alt="Cover preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Category, Cuisine, Difficulty */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Cuisine
                  </label>
                  <select
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                  >
                    {cuisines.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              {/* Times & Servings */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Prep Time (mins)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={prepTime}
                    onChange={(e) => setPrepTime(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Cook Time (mins)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={cookTime}
                    onChange={(e) => setCookTime(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-darkGreen mb-1.5">
                    Servings
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={servings}
                    onChange={(e) => setServings(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Ingredients */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-darkGreen">
                    Step 2: Ingredients
                  </h2>
                  <p className="text-xs text-text-muted">Specify quantities, units, and names</p>
                </div>
                <Button onClick={addIngredient} variant="pale" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  <span>Add Ingredient</span>
                </Button>
              </div>

              <div className="space-y-3">
                {ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-center gap-2.5 p-3 rounded-2xl bg-background border border-border"
                  >
                    <div className="w-full sm:w-24">
                      <input
                        type="text"
                        value={ing.quantity}
                        onChange={(e) => updateIngredient(idx, 'quantity', e.target.value)}
                        placeholder="2"
                        className="w-full px-3 py-2 bg-surface border border-border rounded-xl text-xs sm:text-sm font-semibold text-center focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div className="w-full sm:w-32">
                      <input
                        type="text"
                        value={ing.unit}
                        onChange={(e) => updateIngredient(idx, 'unit', e.target.value)}
                        placeholder="cups / tbsp"
                        className="w-full px-3 py-2 bg-surface border border-border rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div className="w-full sm:flex-1">
                      <input
                        type="text"
                        value={ing.name}
                        onChange={(e) => updateIngredient(idx, 'name', e.target.value)}
                        placeholder="Ingredient name (e.g. All-Purpose Flour)"
                        className="w-full px-3 py-2 bg-surface border border-border rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div className="w-full sm:w-44">
                      <input
                        type="text"
                        value={ing.notes}
                        onChange={(e) => updateIngredient(idx, 'notes', e.target.value)}
                        placeholder="Notes (e.g. sifted)"
                        className="w-full px-3 py-2 bg-surface border border-border rounded-xl text-xs text-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeIngredient(idx)}
                      className="p-2 text-text-muted hover:text-rose-600 self-end sm:self-center transition-colors"
                      title="Remove ingredient"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Cooking Instructions */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-darkGreen">
                    Step 3: Instructions
                  </h2>
                  <p className="text-xs text-text-muted">Break down your recipe step by step</p>
                </div>
                <Button onClick={addInstruction} variant="pale" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  <span>Add Step</span>
                </Button>
              </div>

              <div className="space-y-4">
                {instructions.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-background border border-border space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-sm text-darkGreen flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-paleGreen text-darkGreen flex items-center justify-center text-xs">
                          {idx + 1}
                        </span>
                        Step {idx + 1}
                      </span>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-xs text-text-muted">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <input
                            type="number"
                            min={0}
                            value={step.duration}
                            onChange={(e) =>
                              updateInstruction(idx, 'duration', Number(e.target.value))
                            }
                            className="w-14 px-2 py-1 bg-surface border border-border rounded text-xs text-center"
                          />
                          <span>mins</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeInstruction(idx)}
                          className="p-1 text-text-muted hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      rows={2}
                      value={step.description}
                      onChange={(e) => updateInstruction(idx, 'description', e.target.value)}
                      placeholder={`Explain what to do in step ${idx + 1}...`}
                      className="w-full p-3 bg-surface border border-border rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />

                    {/* Optional Step Visual Guide Image */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-border hover:border-primary text-xs font-medium text-darkGreen cursor-pointer transition-colors shrink-0">
                        <ImageIcon className="w-3.5 h-3.5 text-primary" />
                        <span>{step.image ? 'Change Step Photo' : 'Add Step Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleStepImageUpload(idx, e)}
                          className="hidden"
                        />
                      </label>

                      <input
                        type="url"
                        value={step.image || ''}
                        onChange={(e) => updateInstruction(idx, 'image', e.target.value)}
                        placeholder="Or paste step photo URL (optional)..."
                        className="flex-1 px-3 py-1.5 bg-surface border border-border rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                      />

                      {step.image && (
                        <div className="w-16 h-10 rounded-lg overflow-hidden border border-border shrink-0 bg-stone-100">
                          <img
                            src={step.image}
                            alt={`Step ${idx + 1} preview`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Tags & Dietary Information */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="pb-2 border-b border-border">
                <h2 className="font-serif text-2xl font-bold text-darkGreen">
                  Step 4: Dietary & Lifestyle Tags
                </h2>
                <p className="text-xs text-text-muted">
                  Help cooks with specific dietary preferences discover your dish
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availableDietary.map((tag) => {
                  const isSelected = dietaryTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleDietaryTag(tag)}
                      className={`p-3.5 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-paleGreen border-primary text-darkGreen shadow-sm'
                          : 'bg-background border-border text-text hover:bg-paleGreen/30'
                      }`}
                    >
                      <span>{tag}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Preview & Publish */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="pb-2 border-b border-border">
                <h2 className="font-serif text-2xl font-bold text-darkGreen">
                  Step 5: Review & Publish
                </h2>
                <p className="text-xs text-text-muted">
                  Take a moment to admire your culinary creation before publishing
                </p>
              </div>

              {/* Rendered Preview Card */}
              <div className="bg-background rounded-2xl border border-border p-6 space-y-6">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border">
                  <img src={coverImage} alt={title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="primary">{category}</Badge>
                    <Badge variant="neutral">{cuisine}</Badge>
                    <Badge variant="accent">{difficulty}</Badge>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">
                    {title}
                  </h3>
                  <p className="text-sm text-text-muted mt-2 leading-relaxed">{description}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 p-3 bg-surface rounded-xl border border-border text-center text-xs">
                  <div>
                    <span className="text-text-muted block">Prep</span>
                    <strong className="text-darkGreen">{prepTime}m</strong>
                  </div>
                  <div>
                    <span className="text-text-muted block">Cook</span>
                    <strong className="text-darkGreen">{cookTime}m</strong>
                  </div>
                  <div>
                    <span className="text-text-muted block">Servings</span>
                    <strong className="text-darkGreen">{servings}</strong>
                  </div>
                </div>

                {/* Ingredients snippet */}
                <div>
                  <h4 className="font-serif font-bold text-darkGreen text-sm mb-2">
                    Ingredients ({ingredients.length})
                  </h4>
                  <ul className="text-xs text-text-muted space-y-1">
                    {ingredients.slice(0, 4).map((ing, i) => (
                      <li key={i}>
                        • {ing.quantity} {ing.unit} {ing.name}
                      </li>
                    ))}
                    {ingredients.length > 4 && <li>...and {ingredients.length - 4} more</li>}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-8 border-t border-border flex items-center justify-between mt-8">
            {currentStep > 1 ? (
              <Button onClick={prevStep} variant="outline" size="md">
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span>Previous</span>
              </Button>
            ) : (
              <div />
            )}

            {currentStep < 5 ? (
              <Button onClick={nextStep} variant="primary" size="md">
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => handlePublish(true)}
                  variant="outline"
                  size="md"
                  disabled={isSubmitting}
                >
                  Save as Draft
                </Button>
                <Button
                  onClick={() => handlePublish(false)}
                  variant="accent"
                  size="lg"
                  isLoading={isSubmitting}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  <span>Publish Recipe</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
