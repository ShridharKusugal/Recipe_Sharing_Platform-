import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';
import { connectDB, disconnectDB } from '../config/database.js';
import { seedDatabase } from '../scripts/seed.js';

let app: any;
let authToken: string;
let testUserId: string;
let sampleRecipeId: string;

beforeAll(async () => {
  await connectDB();
  await seedDatabase();
  app = createApp();
});

afterAll(async () => {
  await disconnectDB();
});

describe('Savorly API Endpoints', () => {
  describe('Health Checks', () => {
    it('GET /health returns 200 OK', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });

    it('GET /api/health returns 200 OK', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });

  describe('Authentication System', () => {
    it('POST /api/auth/register creates a new user and returns JWT token', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test Baker',
          username: 'test_baker_99',
          email: 'baker99@savorly.com',
          password: 'Password123!',
          confirmPassword: 'Password123!',
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.username).toBe('test_baker_99');

      authToken = res.body.token;
      testUserId = res.body.user.id;
    });

    it('POST /api/auth/register rejects duplicate emails', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Duplicate Baker',
          username: 'another_user',
          email: 'baker99@savorly.com',
          password: 'Password123!',
        });

      expect(res.status).toBe(409);
      expect(res.body.success).toBe(false);
    });

    it('POST /api/auth/login logs in existing user', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'baker99@savorly.com',
          password: 'Password123!',
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
    });

    it('POST /api/auth/login rejects incorrect passwords', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'baker99@savorly.com',
          password: 'WrongPassword!',
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('GET /api/auth/me returns authenticated user details', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.user.email).toBe('baker99@savorly.com');
    });

    it('GET /api/auth/me rejects requests without token', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.status).toBe(401);
    });
  });

  describe('Recipe Endpoints', () => {
    it('GET /api/recipes returns paginated recipe list', async () => {
      const res = await request(app).get('/api/recipes?limit=10&page=1');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.recipes.length).toBeGreaterThan(0);
      sampleRecipeId = res.body.recipes[0]._id;
    });

    it('GET /api/recipes/categories returns all categories with recipe counts', async () => {
      const res = await request(app).get('/api/recipes/categories');
      expect(res.status).toBe(200);
      expect(res.body.categories).toBeInstanceOf(Array);
      expect(res.body.categories.length).toBeGreaterThanOrEqual(10);
    });

    it('GET /api/recipes with category filter filters correctly', async () => {
      const res = await request(app).get('/api/recipes?category=Breakfast');
      expect(res.status).toBe(200);
      expect(res.body.recipes.every((r: any) => r.category.toLowerCase() === 'breakfast')).toBe(true);
    });

    it('GET /api/recipes/:id returns single recipe with related recipes', async () => {
      const res = await request(app).get(`/api/recipes/${sampleRecipeId}`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.recipe._id).toBe(sampleRecipeId);
      expect(res.body.related).toBeInstanceOf(Array);
    });

    it('POST /api/recipes creates a new recipe when authenticated', async () => {
      const newRecipe = {
        title: 'Homemade Olive Rosemary Focaccia',
        description: 'Crispy exterior, airy bubbly crumb with fresh rosemary and sea salt.',
        coverImage: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=1000&q=80',
        category: 'Baking',
        cuisine: 'Italian',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 25,
        servings: 6,
        ingredients: [
          { quantity: 500, unit: 'g', name: 'Bread Flour' },
          { quantity: 400, unit: 'ml', name: 'Lukewarm Water' },
          { quantity: 2, unit: 'tbsp', name: 'Fresh Rosemary' },
          { quantity: 0.25, unit: 'cup', name: 'Extra Virgin Olive Oil' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Mix dough and perform stretch and folds every 30 minutes.' },
          { stepNumber: 2, description: 'Dimple with fingers, drizzle olive oil and bake at 220C.' },
        ],
        dietaryTags: ['Vegetarian', 'Vegan'],
      };

      const res = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newRecipe);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.recipe.title).toBe(newRecipe.title);
      expect(res.body.recipe.slug).toBeDefined();
    });

    it('POST /api/recipes/:id/like toggles recipe like count atomically', async () => {
      const likeRes = await request(app)
        .post(`/api/recipes/${sampleRecipeId}/like`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(likeRes.status).toBe(200);
      expect(likeRes.body.isLiked).toBe(true);

      // Unlike
      const unlikeRes = await request(app)
        .post(`/api/recipes/${sampleRecipeId}/like`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(unlikeRes.status).toBe(200);
      expect(unlikeRes.body.isLiked).toBe(false);
    });

    it('POST /api/recipes/:id/save toggles recipe bookmark', async () => {
      const saveRes = await request(app)
        .post(`/api/recipes/${sampleRecipeId}/save`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(saveRes.status).toBe(200);
      expect(saveRes.body.isSaved).toBe(true);

      const unsaveRes = await request(app)
        .delete(`/api/recipes/${sampleRecipeId}/save`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(unsaveRes.status).toBe(200);
      expect(unsaveRes.body.isSaved).toBe(false);
    });
  });

  describe('Comments System', () => {
    let commentId: string;

    it('POST /api/recipes/:id/comments adds comment', async () => {
      const res = await request(app)
        .post(`/api/recipes/${sampleRecipeId}/comments`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ content: 'Incredible texture and taste! Highly recommended.' });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.comment.content).toBe('Incredible texture and taste! Highly recommended.');
      commentId = res.body.comment._id;
    });

    it('GET /api/recipes/:id/comments lists comments', async () => {
      const res = await request(app).get(`/api/recipes/${sampleRecipeId}/comments`);
      expect(res.status).toBe(200);
      expect(res.body.comments.length).toBeGreaterThan(0);
    });

    it('DELETE /api/comments/:commentId allows author to delete', async () => {
      const res = await request(app)
        .delete(`/api/comments/${commentId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('Newsletter Subscription', () => {
    it('POST /api/newsletter/subscribe stores new subscriber', async () => {
      const res = await request(app)
        .post('/api/newsletter/subscribe')
        .send({ email: 'gourmet_lover@test.com' });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
    });
  });
});
