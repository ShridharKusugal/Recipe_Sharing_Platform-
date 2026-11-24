import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/database.js';
import { User } from '../models/User.js';
import { Recipe } from '../models/Recipe.js';
import { Comment } from '../models/Comment.js';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';
import { createSlug } from '../utils/slugify.js';

export const seedDatabase = async () => {
  try {
    console.log('[Seed] Starting database seed process...');
    await connectDB();

    // Clear existing collections
    await User.deleteMany({});
    await Recipe.deleteMany({});
    await Comment.deleteMany({});
    await NewsletterSubscriber.deleteMany({});
    console.log('[Seed] Cleared existing data.');

    // 1. Create sample creators
    const passwordHash = await bcrypt.hash('Savorly123!', 10);

    const usersData = [
      {
        name: 'Elena Rostova',
        username: 'chef_elena',
        email: 'elena@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=1600&q=80',
        bio: 'Italian culinary specialist celebrating rustic slow-cooked sauces, hand-rolled pastas, and Mediterranean sunshine.',
        location: 'Florence, Italy',
      },
      {
        name: 'Arjun Sharma',
        username: 'arjun_cooks',
        email: 'arjun@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1600&q=80',
        bio: 'Spice alchemist exploring regional Indian heritage dishes, crisp dosas, and aromatic biryanis.',
        location: 'Bengaluru, India',
      },
      {
        name: 'Mei Ling',
        username: 'noodle_art',
        email: 'mei@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1600&q=80',
        bio: 'East Asian culinary adventurer, slow broth simmerer, hand-pulled noodles enthusiast, and dumpling master.',
        location: 'Tokyo, Japan',
      },
      {
        name: 'Claire Dupont',
        username: 'claire_pastry',
        email: 'claire@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1600&q=80',
        bio: 'Pastry chef and baker. Dedicated to sourdough loaves, velvety custards, and warm chocolate brownies.',
        location: 'Paris, France',
      },
      {
        name: 'Mateo Silva',
        username: 'mateo_tacos',
        email: 'mateo@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1600&q=80',
        bio: 'Street-food passionate. Charred chiles, fresh lime, handmade tortillas, and smoky salsas.',
        location: 'Oaxaca, Mexico',
      },
      {
        name: 'Sarah Jenkins',
        username: 'sarah_greens',
        email: 'sarah@savorly.com',
        passwordHash,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80',
        bio: 'Plant-forward nutritionist crafting energizing smoothies, crisp grain bowls, and feel-good cooking.',
        location: 'San Francisco, USA',
      },
    ];

    const users = await User.insertMany(usersData);
    console.log(`[Seed] Created ${users.length} creator accounts.`);

    // Set up mutual follows
    users[0].followers.push(users[1]._id, users[2]._id);
    users[0].following.push(users[1]._id);
    await users[0].save();

    users[1].followers.push(users[0]._id);
    users[1].following.push(users[0]._id, users[2]._id);
    await users[1].save();

    // Map creator by index
    const [elena, arjun, mei, claire, mateo, sarah] = users;

    // 2. Prepare 24 High Quality Realistic Recipes
    const rawRecipes = [
      {
        title: 'Crispy Masala Dosa with Spiced Potato',
        creator: arjun._id,
        category: 'Breakfast',
        cuisine: 'Indian',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        description: 'Golden, paper-thin fermented crepes stuffed with fragrant mustard-seed turmeric mashed potatoes, served alongside cool coconut chutney and fiery sambar.',
        coverImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'Fermented Dosa Batter', notes: 'Rice and urad dal blend' },
          { quantity: 4, unit: 'medium', name: 'Potatoes', notes: 'Boiled and peeled' },
          { quantity: 1, unit: 'large', name: 'Onion', notes: 'Thinly sliced' },
          { quantity: 1, unit: 'tsp', name: 'Mustard Seeds', notes: 'Black' },
          { quantity: 0.5, unit: 'tsp', name: 'Turmeric Powder' },
          { quantity: 2, unit: 'tbsp', name: 'Ghee or Sesame Oil' },
          { quantity: 10, unit: 'leaves', name: 'Curry Leaves', notes: 'Fresh' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Heat oil in a heavy skillet. Add mustard seeds and let them crackle before tossing in fresh curry leaves and sliced onions until translucent.', duration: 5 },
          { stepNumber: 2, description: 'Add turmeric powder, crushed green chilies, and mashed boiled potatoes. Season with sea salt and mix gently until aromatic and golden.', duration: 7 },
          { stepNumber: 3, description: 'Heat a seasoned cast-iron tawa on high heat. Pour a ladle of batter in the center and spread in quick concentric circles into a thin crepe.', duration: 3 },
          { stepNumber: 4, description: 'Drizzle ghee along the edges. When the underside turns deep golden and crisp, spoon the spiced potato filling into the center and roll into a cylinder.', duration: 5 },
        ],
      },
      {
        title: 'Paneer Butter Masala',
        creator: arjun._id,
        category: 'Dinner',
        cuisine: 'Indian',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 30,
        servings: 4,
        description: 'Melt-in-your-mouth paneer cubes simmered in a velvety, rich tomato and cashew gravy delicately perfumed with crushed green cardamom and dried fenugreek leaves.',
        coverImage: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Gluten-Free'],
        ingredients: [
          { quantity: 400, unit: 'g', name: 'Fresh Paneer', notes: 'Cut into bite-sized cubes' },
          { quantity: 5, unit: 'large', name: 'Ripe Tomatoes', notes: 'Blanched and pureed' },
          { quantity: 15, unit: 'pieces', name: 'Cashews', notes: 'Soaked in warm water and blended' },
          { quantity: 3, unit: 'tbsp', name: 'Butter', notes: 'Unsalted' },
          { quantity: 3, unit: 'tbsp', name: 'Fresh Heavy Cream' },
          { quantity: 1, unit: 'tbsp', name: 'Kasuri Methi', notes: 'Crushed dried fenugreek leaves' },
          { quantity: 1, unit: 'tsp', name: 'Garam Masala' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Melt butter in a heavy-bottomed Dutch oven. Add ginger-garlic paste and saute until fragrant without browning.', duration: 3 },
          { stepNumber: 2, description: 'Pour in the tomato puree, Kashmiri red chili powder, and sea salt. Simmer covered on medium heat until the oil begins to separate.', duration: 15 },
          { stepNumber: 3, description: 'Whisk in the smooth cashew paste and a touch of warm water. Stir continuously to form a silky, luscious gravy.', duration: 5 },
          { stepNumber: 4, description: 'Gently fold in paneer cubes, crushed kasuri methi, and garam masala. Finish with heavy cream and serve warm with garlic naan.', duration: 7 },
        ],
      },
      {
        title: 'Hyderabadi Vegetable Dum Biryani',
        creator: arjun._id,
        category: 'Dinner',
        cuisine: 'Indian',
        difficulty: 'Hard',
        prepTime: 30,
        cookTime: 45,
        servings: 6,
        description: 'Layered aged basmati rice infused with saffron milk, whole spices, caramelized shallots, fresh mint, and tender garden vegetables slow-cooked in sealed dum steam.',
        coverImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Gluten-Free'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'Aged Basmati Rice', notes: 'Soaked for 30 minutes' },
          { quantity: 3, unit: 'cups', name: 'Mixed Vegetables', notes: 'Carrots, cauliflower, french beans, peas' },
          { quantity: 1, unit: 'cup', name: 'Greek Yogurt', notes: 'Whisked' },
          { quantity: 2, unit: 'large', name: 'Onions', notes: 'Thinly sliced and deep fried till golden (Birista)' },
          { quantity: 0.5, unit: 'tsp', name: 'Saffron Strands', notes: 'Steeped in 3 tbsp warm milk' },
          { quantity: 0.5, unit: 'cup', name: 'Fresh Mint & Cilantro leaves', notes: 'Roughly chopped' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Parboil soaked basmati rice in salted water with whole cardamom, cinnamon, and cloves until 70% cooked. Drain and set aside.', duration: 10 },
          { stepNumber: 2, description: 'Marinate mixed vegetables with yogurt, ginger garlic paste, biryani masala, turmeric, and half the fried onions.', duration: 15 },
          { stepNumber: 3, description: 'In a thick heavy pot, layer the marinated vegetables at the bottom followed by parboiled rice, mint, saffron milk, and ghee.', duration: 8 },
          { stepNumber: 4, description: 'Seal tightly with foil and a lid. Cook on low heat for 25 minutes until aromatic steam builds up and grains fluff effortlessly.', duration: 25 },
        ],
      },
      {
        title: 'Fragrant South Indian Lemon Rice',
        creator: arjun._id,
        category: 'Lunch',
        cuisine: 'Indian',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 15,
        servings: 3,
        description: 'Fluffy steamed rice tempered with crunchy peanuts, roasted lentils, green chilies, turmeric, fresh curry leaves, and generous splashes of fresh lime juice.',
        coverImage: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Quick Meal'],
        ingredients: [
          { quantity: 3, unit: 'cups', name: 'Cooked Basmati or Sona Masoori Rice', notes: 'Cooled completely' },
          { quantity: 3, unit: 'tbsp', name: 'Fresh Lemon Juice' },
          { quantity: 0.25, unit: 'cup', name: 'Raw Peanuts' },
          { quantity: 1, unit: 'tsp', name: 'Mustard Seeds' },
          { quantity: 1, unit: 'tbsp', name: 'Chana Dal', notes: 'Split bengal gram' },
          { quantity: 0.5, unit: 'tsp', name: 'Turmeric Powder' },
          { quantity: 2, unit: 'tbsp', name: 'Sesame Oil' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Heat sesame oil in a wok. Add peanuts and chana dal, roasting slowly on low flame until crunchy and deep amber.', duration: 5 },
          { stepNumber: 2, description: 'Add mustard seeds, green chilies, and fresh curry leaves until fragrant, then remove wok from flame and stir in turmeric powder and salt.', duration: 2 },
          { stepNumber: 3, description: 'Add fresh lemon juice and gently fold in the cooled rice using a wide spatula so grains remain intact. Rest for 10 minutes before serving.', duration: 5 },
        ],
      },
      {
        title: 'Creamy Wild Mushroom Tagliatelle',
        creator: elena._id,
        category: 'Dinner',
        cuisine: 'Italian',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        description: 'Silky ribbons of bronze-cut tagliatelle tossed with pan-seared cremini and chanterelle mushrooms, white wine, garlic herb butter, and Parmigiano-Reggiano.',
        coverImage: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 400, unit: 'g', name: 'Fresh Tagliatelle Pasta' },
          { quantity: 350, unit: 'g', name: 'Wild Mushrooms', notes: 'Chanterelles, cremini, shiitake sliced' },
          { quantity: 3, unit: 'cloves', name: 'Garlic', notes: 'Finely minced' },
          { quantity: 0.5, unit: 'cup', name: 'Dry White Wine' },
          { quantity: 0.5, unit: 'cup', name: 'Heavy Cream' },
          { quantity: 0.75, unit: 'cup', name: 'Parmigiano-Reggiano', notes: 'Freshly grated' },
          { quantity: 2, unit: 'tbsp', name: 'Fresh Thyme & Flat-Leaf Parsley' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Boil pasta in generously salted water until al dente. Reserve 1/2 cup pasta cooking water before draining.', duration: 8 },
          { stepNumber: 2, description: 'In a wide skillet, sear wild mushrooms in foaming butter on high heat until deeply browned with caramelized edges.', duration: 7 },
          { stepNumber: 3, description: 'Add minced garlic and thyme, deglaze with dry white wine, and simmer until reduced by half.', duration: 3 },
          { stepNumber: 4, description: 'Pour in cream and pasta cooking water. Toss the pasta vigorously with Parmigiano-Reggiano until a glossy sauce coats every ribbon.', duration: 4 },
        ],
      },
      {
        title: 'Artisanal Neapolitan Margherita Pizza',
        creator: elena._id,
        category: 'Dinner',
        cuisine: 'Italian',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 12,
        servings: 2,
        description: 'A wood-fired style blistered crust crowned with crushed San Marzano tomatoes, fresh buffalo mozzarella, aromatic basil leaves, and cold-pressed extra virgin olive oil.',
        coverImage: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 1, unit: 'ball', name: 'Fermented Pizza Dough', notes: 'Tipo 00 flour slow fermented' },
          { quantity: 0.5, unit: 'cup', name: 'San Marzano Crushed Tomatoes' },
          { quantity: 150, unit: 'g', name: 'Fresh Buffalo Mozzarella', notes: 'Torn by hand and drained' },
          { quantity: 8, unit: 'leaves', name: 'Fresh Basil' },
          { quantity: 2, unit: 'tbsp', name: 'Extra Virgin Olive Oil' },
          { quantity: 1, unit: 'pinch', name: 'Flaky Maldon Salt' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Preheat oven with a baking steel or stone to highest temperature (at least 260°C / 500°F) for 45 minutes.', duration: 45 },
          { stepNumber: 2, description: 'Gently stretch dough on a semolina-dusted peel, pressing outwards to preserve an airy rim (cornicione).', duration: 4 },
          { stepNumber: 3, description: 'Spread crushed tomatoes lightly over the base, scatter torn mozzarella, and drizzle olive oil.', duration: 2 },
          { stepNumber: 4, description: 'Bake for 7-10 minutes until crust is blistered and cheese is bubbling. Garnish immediately with fresh basil and sea salt.', duration: 8 },
        ],
      },
      {
        title: 'Fudgy Dark Chocolate Espresso Brownies',
        creator: claire._id,
        category: 'Dessert',
        cuisine: 'American',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 25,
        servings: 12,
        description: 'Ultra-dense, intensely chocolatey brownies with crackly shiny tops, infused with Dutch cocoa, 70% dark Belgian chocolate chunks, and a shot of espresso.',
        coverImage: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 200, unit: 'g', name: '70% Dark Chocolate', notes: 'Chopped' },
          { quantity: 150, unit: 'g', name: 'Unsalted Butter' },
          { quantity: 3, unit: 'large', name: 'Eggs', notes: 'Room temperature' },
          { quantity: 1, unit: 'cup', name: 'Cane Sugar' },
          { quantity: 0.5, unit: 'cup', name: 'All-Purpose Flour' },
          { quantity: 0.33, unit: 'cup', name: 'Dutch-processed Cocoa Powder' },
          { quantity: 1, unit: 'shot', name: 'Fresh Espresso' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Melt dark chocolate and butter together in a heatproof bowl set over simmering water until velvety and glossy.', duration: 5 },
          { stepNumber: 2, description: 'Whip eggs and sugar vigorously with an electric mixer for 5 minutes until pale, thick, and ribbon-like.', duration: 5 },
          { stepNumber: 3, description: 'Fold melted chocolate and espresso into the egg foam, then sift in cocoa powder, flour, and sea salt.', duration: 4 },
          { stepNumber: 4, description: 'Pour into parchment-lined baking pan. Bake at 175°C (350°F) for 22 minutes until center is just set. Cool before slicing.', duration: 22 },
        ],
      },
      {
        title: 'Fluffy Blueberry Buttermilk Pancakes',
        creator: claire._id,
        category: 'Breakfast',
        cuisine: 'American',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        description: 'Cloud-soft griddle pancakes bursting with juicy wild blueberries, topped with whipped vanilla butter and pure grade-A maple syrup.',
        coverImage: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Quick Meal'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'All-Purpose Flour' },
          { quantity: 2, unit: 'cups', name: 'Cultured Buttermilk' },
          { quantity: 2, unit: 'large', name: 'Eggs' },
          { quantity: 0.25, unit: 'cup', name: 'Melted Butter' },
          { quantity: 2, unit: 'tsp', name: 'Baking Powder' },
          { quantity: 1, unit: 'cup', name: 'Fresh Blueberries' },
          { quantity: 0.25, unit: 'cup', name: 'Maple Syrup' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Whisk dry ingredients in a large bowl. In a separate jug, whisk buttermilk, eggs, and melted butter.', duration: 4 },
          { stepNumber: 2, description: 'Pour wet into dry and stir gently just until combined. Do not overmix—small lumps yield the fluffiest crumb.', duration: 2 },
          { stepNumber: 3, description: 'Heat a buttered griddle over medium heat. Ladle batter and press fresh blueberries into each circle.', duration: 3 },
          { stepNumber: 4, description: 'Flip when bubbles form across the surface and cook until golden brown on both sides. Serve immediately.', duration: 4 },
        ],
      },
      {
        title: 'Creamy Hass Avocado Sourdough Toast',
        creator: sarah._id,
        category: 'Breakfast',
        cuisine: 'American',
        difficulty: 'Easy',
        prepTime: 8,
        cookTime: 5,
        servings: 2,
        description: 'Thick toasted artisan sourdough slathered with coarse lemon-mashed avocado, sprinkled with everything bagel seasoning, chili flakes, microgreens, and olive oil.',
        coverImage: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Healthy', 'Quick Meal'],
        ingredients: [
          { quantity: 2, unit: 'thick slices', name: 'Artisan Country Sourdough' },
          { quantity: 2, unit: 'ripe', name: 'Hass Avocados' },
          { quantity: 1, unit: 'tbsp', name: 'Lemon Juice' },
          { quantity: 1, unit: 'tbsp', name: 'Everything Bagel Seasoning' },
          { quantity: 1, unit: 'pinch', name: 'Aleppo Pepper Flakes' },
          { quantity: 0.5, unit: 'cup', name: 'Microgreens or Pea Shoots' },
          { quantity: 1, unit: 'tbsp', name: 'Extra Virgin Olive Oil' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Toast sourdough slices until deeply golden with crisp edges and a chewy center.', duration: 3 },
          { stepNumber: 2, description: 'Scoop avocado flesh into a bowl and mash roughly with a fork, lemon juice, sea salt, and olive oil.', duration: 2 },
          { stepNumber: 3, description: 'Pile mashed avocado generously onto the warm toast, smoothing with the back of a spoon.', duration: 2 },
          { stepNumber: 4, description: 'Garnish with everything bagel seasoning, chili flakes, microgreens, and a drizzle of olive oil.', duration: 1 },
        ],
      },
      {
        title: 'Tropical Mango Passionfruit Smoothie Bowl',
        creator: sarah._id,
        category: 'Breakfast',
        cuisine: 'Other',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 0,
        servings: 2,
        description: 'Thick, frosty golden smoothie bowl made with Alphonso mangoes, creamy coconut milk, chia seeds, fresh dragonfruit, and toasted granola clusters.',
        coverImage: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Healthy', 'Quick Meal'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'Frozen Mango Chunks', notes: 'Alphonso or honey mango' },
          { quantity: 1, unit: 'frozen', name: 'Banana' },
          { quantity: 0.5, unit: 'cup', name: 'Cold Coconut Milk' },
          { quantity: 1, unit: 'fresh', name: 'Passionfruit', notes: 'Pulp scooped' },
          { quantity: 0.25, unit: 'cup', name: 'Almond Butter Granola' },
          { quantity: 1, unit: 'tbsp', name: 'Chia Seeds' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Blend frozen mango chunks, banana, and coconut milk in a high-speed blender using a tamper until ultra-thick like soft serve.', duration: 3 },
          { stepNumber: 2, description: 'Spoon the vibrant smoothie into chilled coconut or ceramic bowls.', duration: 2 },
          { stepNumber: 3, description: 'Arrange passionfruit pulp, granola clusters, coconut flakes, and chia seeds artfully on top.', duration: 3 },
        ],
      },
      {
        title: 'Classic Venetian Mascarpone Tiramisu',
        creator: elena._id,
        category: 'Dessert',
        cuisine: 'Italian',
        difficulty: 'Medium',
        prepTime: 25,
        cookTime: 0,
        servings: 8,
        description: 'Authentic Italian classic layered with espresso-soaked Savoiardi ladyfingers, whipped egg yolk mascarpone cream, and a dusting of dark Valrhona cocoa.',
        coverImage: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 500, unit: 'g', name: 'Mascarpone Cheese', notes: 'Room temperature' },
          { quantity: 4, unit: 'large', name: 'Fresh Egg Yolks' },
          { quantity: 0.5, unit: 'cup', name: 'Granulated Sugar' },
          { quantity: 1.5, unit: 'cups', name: 'Freshly Brewed Strong Espresso' },
          { quantity: 24, unit: 'pieces', name: 'Savoiardi Ladyfingers' },
          { quantity: 3, unit: 'tbsp', name: 'Marsala Wine or Amaretto' },
          { quantity: 0.25, unit: 'cup', name: 'Valrhona Unsweetened Cocoa Powder' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Whisk egg yolks and sugar over a bain-marie until pale, thick, and temperature reaches 70°C. Beat in mascarpone until silky.', duration: 10 },
          { stepNumber: 2, description: 'Combine cooled espresso and Marsala wine in a shallow dish. Dip each ladyfinger for 1-2 seconds only.', duration: 4 },
          { stepNumber: 3, description: 'Lay a tight layer of soaked biscuits in a glass dish and spread half the mascarpone cream evenly across.', duration: 4 },
          { stepNumber: 4, description: 'Repeat with a second layer of biscuits and cream. Chill for at least 6 hours, then dust generously with cocoa powder before serving.', duration: 5 },
        ],
      },
      {
        title: 'Crispy Charred Cauliflower & Black Bean Tacos',
        creator: mateo._id,
        category: 'Lunch',
        cuisine: 'Mexican',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        description: 'Warm corn tortillas stuffed with cumin-paprika spiced roasted cauliflower, seasoned black beans, pickled red onions, crumbled cotija, and cilantro lime crema.',
        coverImage: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Gluten-Free', 'Healthy'],
        ingredients: [
          { quantity: 1, unit: 'head', name: 'Cauliflower', notes: 'Cut into bite-sized florets' },
          { quantity: 1, unit: 'can', name: 'Black Beans', notes: 'Rinsed and drained' },
          { quantity: 8, unit: 'small', name: 'White Corn Tortillas' },
          { quantity: 1, unit: 'tbsp', name: 'Smoked Paprika & Cumin' },
          { quantity: 0.5, unit: 'cup', name: 'Pickled Red Onions' },
          { quantity: 0.5, unit: 'cup', name: 'Cotija Cheese or Queso Fresco', notes: 'Crumbled' },
          { quantity: 0.33, unit: 'cup', name: 'Cilantro Crema' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Toss cauliflower florets with olive oil, smoked paprika, cumin, and garlic powder. Roast at 220°C (425°F) for 20 minutes until edges are crisp and charred.', duration: 20 },
          { stepNumber: 2, description: 'Warm black beans in a skillet with a squeeze of fresh lime juice and sea salt.', duration: 3 },
          { stepNumber: 3, description: 'Char corn tortillas directly over an open flame or in a hot dry skillet for 30 seconds per side.', duration: 4 },
          { stepNumber: 4, description: 'Assemble tacos with black beans, charred cauliflower, pickled onions, cotija cheese, and cilantro crema drizzle.', duration: 3 },
        ],
      },
      {
        title: 'Authentic Thai Green Curry with Tofu',
        creator: mei._id,
        category: 'Dinner',
        cuisine: 'Asian',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        description: 'Aromatic coconut broth infused with lemongrass, galangal, kaffir lime leaves, Thai green chilies, crispy tofu cubes, bamboo shoots, and Thai holy basil.',
        coverImage: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free'],
        ingredients: [
          { quantity: 350, unit: 'g', name: 'Extra-Firm Tofu', notes: 'Pressed and cubed' },
          { quantity: 3, unit: 'tbsp', name: 'Authentic Thai Green Curry Paste' },
          { quantity: 1, unit: 'can', name: 'Full-Fat Coconut Milk' },
          { quantity: 1, unit: 'cup', name: 'Bamboo Shoots', notes: 'Sliced' },
          { quantity: 1, unit: 'cup', name: 'Thai Eggplants or Zucchini', notes: 'Quartered' },
          { quantity: 4, unit: 'leaves', name: 'Kaffir Lime Leaves', notes: 'Torn' },
          { quantity: 1, unit: 'cup', name: 'Fresh Thai Basil Leaves' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Pan-sear pressed tofu cubes in coconut oil until golden and crisp on all sides, then remove to a plate.', duration: 6 },
          { stepNumber: 2, description: 'Crack 3 tbsp of coconut cream in a hot wok until fragrant oil separates. Add green curry paste and fry for 2 minutes.', duration: 3 },
          { stepNumber: 3, description: 'Pour in the remaining coconut milk and vegetable broth. Add torn kaffir lime leaves, eggplants, and bamboo shoots. Simmer gently.', duration: 10 },
          { stepNumber: 4, description: 'Fold in the crisped tofu, palm sugar, soy sauce, and Thai basil leaves. Serve bubbling hot over jasmine rice.', duration: 3 },
        ],
      },
      {
        title: 'Chili Crisp Garlic Scallion Noodles',
        creator: mei._id,
        category: 'Dinner',
        cuisine: 'Asian',
        difficulty: 'Easy',
        prepTime: 8,
        cookTime: 10,
        servings: 2,
        description: 'Chewy handmade wheat noodles tossed in sizzling garlic scallion oil, dark mushroom soy sauce, Chinese black vinegar, and spicy homemade chili crisp.',
        coverImage: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Quick Meal'],
        ingredients: [
          { quantity: 200, unit: 'g', name: 'Wide Knife-Cut Noodles or Ramen' },
          { quantity: 4, unit: 'cloves', name: 'Garlic', notes: 'Finely grated' },
          { quantity: 3, unit: 'stalks', name: 'Scallions', notes: 'Thinly sliced' },
          { quantity: 2, unit: 'tbsp', name: 'Chili Crisp with Fried Garlic' },
          { quantity: 1.5, unit: 'tbsp', name: 'Dark Soy Sauce' },
          { quantity: 1, unit: 'tbsp', name: 'Chinkiang Black Vinegar' },
          { quantity: 3, unit: 'tbsp', name: 'Toasted Sesame Oil' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Cook wide knife-cut noodles in boiling water until al dente with a pleasant chew. Drain well.', duration: 5 },
          { stepNumber: 2, description: 'Place grated garlic, scallion whites, chili flakes, and toasted sesame seeds in a heatproof serving bowl.', duration: 2 },
          { stepNumber: 3, description: 'Heat sesame oil in a small saucepan until smoking hot, then pour directly over aromatics to release explosive sizzle and fragrance.', duration: 2 },
          { stepNumber: 4, description: 'Whisk in dark soy sauce, black vinegar, and chili crisp. Toss noodles vigorously and garnish with scallion greens.', duration: 2 },
        ],
      },
      {
        title: 'Sun-Drenched Greek Mediterranean Salad',
        creator: elena._id,
        category: 'Lunch',
        cuisine: 'Mediterranean',
        difficulty: 'Easy',
        prepTime: 12,
        cookTime: 0,
        servings: 4,
        description: 'Crisp heirloom tomatoes, Persian cucumbers, Kalamata olives, thinly sliced red onion, and barrel-aged Greek feta slab drizzled with wild oregano vinaigrette.',
        coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Gluten-Free', 'Healthy', 'Quick Meal'],
        ingredients: [
          { quantity: 4, unit: 'large', name: 'Ripe Heirloom Tomatoes', notes: 'Cut into wedges' },
          { quantity: 2, unit: 'medium', name: 'Persian Cucumbers', notes: 'Cut into thick half-moons' },
          { quantity: 0.5, unit: 'cup', name: 'Kalamata Olives', notes: 'Whole, pitted' },
          { quantity: 0.5, unit: 'medium', name: 'Red Onion', notes: 'Thinly shaved' },
          { quantity: 200, unit: 'g', name: 'Greek Sheep Milk Feta', notes: 'Single thick slab' },
          { quantity: 3, unit: 'tbsp', name: 'Greek Extra Virgin Olive Oil' },
          { quantity: 1, unit: 'tbsp', name: 'Wild Dried Oregano' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Toss tomato wedges, cucumber slices, shaved red onion, and Kalamata olives in a shallow wide ceramic platter.', duration: 4 },
          { stepNumber: 2, description: 'Season with a pinch of sea salt, freshly cracked black pepper, and red wine vinegar.', duration: 2 },
          { stepNumber: 3, description: 'Rest the slab of feta cheese right on top of the vegetables.', duration: 1 },
          { stepNumber: 4, description: 'Drizzle liberally with single-estate extra virgin olive oil and crush fragrant wild oregano over everything.', duration: 2 },
        ],
      },
      {
        title: 'Warm Cinnamon Pecan Banana Bread',
        creator: claire._id,
        category: 'Baking',
        cuisine: 'American',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 50,
        servings: 10,
        description: 'Exceptionally moist and tender loaf made with ultra-ripe caramelized bananas, brown butter, warm ground cinnamon, and toasted buttered pecans.',
        coverImage: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 4, unit: 'very ripe', name: 'Bananas', notes: 'Heavily speckled and mashed' },
          { quantity: 0.5, unit: 'cup', name: 'Unsalted Butter', notes: 'Melted and browned' },
          { quantity: 0.75, unit: 'cup', name: 'Dark Brown Sugar' },
          { quantity: 2, unit: 'large', name: 'Eggs' },
          { quantity: 1.5, unit: 'cups', name: 'All-Purpose Flour' },
          { quantity: 1, unit: 'tsp', name: 'Ground Cinnamon' },
          { quantity: 0.75, unit: 'cup', name: 'Pecans', notes: 'Toasted and roughly chopped' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Melt butter in a skillet until foaming subside and nutty golden-brown milk solids form. Let cool slightly.', duration: 6 },
          { stepNumber: 2, description: 'In a large bowl, whisk mashed bananas, brown butter, brown sugar, eggs, and pure vanilla extract.', duration: 4 },
          { stepNumber: 3, description: 'Gently fold in flour, baking soda, ground cinnamon, and chopped toasted pecans with a rubber spatula.', duration: 3 },
          { stepNumber: 4, description: 'Transfer into buttered loaf pan. Bake at 175°C (350°F) for 50-55 minutes until a toothpick inserted into center comes out clean.', duration: 52 },
        ],
      },
      {
        title: 'Classic Rich Butter Chicken (Murgh Makhani)',
        creator: arjun._id,
        category: 'Dinner',
        cuisine: 'Indian',
        difficulty: 'Medium',
        prepTime: 25,
        cookTime: 35,
        servings: 4,
        description: 'Tender tandoori-marinated chicken thighs charred over high heat and simmered in a velvety butter, tomato, honey, and cream gravy with crushed fenugreek.',
        coverImage: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Gluten-Free', 'High Protein'],
        ingredients: [
          { quantity: 600, unit: 'g', name: 'Boneless Chicken Thighs', notes: 'Cut into bite-sized pieces' },
          { quantity: 0.5, unit: 'cup', name: 'Yogurt', notes: 'Thick Greek or hung curd' },
          { quantity: 4, unit: 'tbsp', name: 'Butter', notes: 'Unsalted' },
          { quantity: 500, unit: 'g', name: 'Plum Tomatoes', notes: 'Pureed and strained' },
          { quantity: 0.5, unit: 'cup', name: 'Heavy Cream' },
          { quantity: 1, unit: 'tbsp', name: 'Honey or Jaggery' },
          { quantity: 1, unit: 'tbsp', name: 'Kasuri Methi' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Marinate chicken thighs in yogurt, lemon juice, Kashmiri chili, ginger garlic paste, and garam masala for at least 30 minutes.', duration: 30 },
          { stepNumber: 2, description: 'Broil or sear marinated chicken in a smoking skillet until char marks develop, then remove and set aside.', duration: 10 },
          { stepNumber: 3, description: 'Simmer strained tomato puree with whole spices and butter until reduced and thickened. Blend with cashew paste for ultra-velvety texture.', duration: 15 },
          { stepNumber: 4, description: 'Drop the charred chicken pieces into the bubbling sauce. Simmer 7 minutes, then stir in heavy cream, honey, and crushed kasuri methi.', duration: 8 },
        ],
      },
      {
        title: 'Rich Tonkotsu-Style Ramen with Marinated Egg',
        creator: mei._id,
        category: 'Dinner',
        cuisine: 'Asian',
        difficulty: 'Hard',
        prepTime: 30,
        cookTime: 60,
        servings: 4,
        description: 'Silky, full-bodied pork and dashi broth served over springy hand-crafted ramen noodles, seared chashu pork belly, ajitsuke tamago, bamboo, and nori.',
        coverImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['High Protein'],
        ingredients: [
          { quantity: 4, unit: 'portions', name: 'Fresh Alkaline Ramen Noodles' },
          { quantity: 6, unit: 'cups', name: 'Rich Pork and Chicken Broth', notes: 'Slow-simmered' },
          { quantity: 8, unit: 'slices', name: 'Seared Chashu Pork Belly' },
          { quantity: 4, unit: 'halved', name: 'Ajitsuke Tamago', notes: 'Soy-marinated soft-boiled eggs' },
          { quantity: 4, unit: 'tbsp', name: 'Shoyu Tare Sauce' },
          { quantity: 4, unit: 'sheets', name: 'Roasted Nori Seaweed' },
          { quantity: 0.5, unit: 'cup', name: 'Menma', notes: 'Seasoned bamboo shoots' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Bring the rich broth to a rolling boil so the collagen and fats emulsify into an opaque, creamy liquid.', duration: 15 },
          { stepNumber: 2, description: 'Ladle 1 tbsp tare and 1 tsp scallion aroma oil into the bottom of each warmed ceramic ramen bowl.', duration: 2 },
          { stepNumber: 3, description: 'Boil fresh alkaline ramen noodles for exactly 90 seconds until springy with a firm bite, drain vigorously, and place into broth.', duration: 2 },
          { stepNumber: 4, description: 'Fold noodles neatly. Top with seared chashu slices, jammy soy egg halves, menma, scallions, and crisp sheets of nori.', duration: 3 },
        ],
      },
      {
        title: 'New York Baked Vanilla Bean Cheesecake',
        creator: claire._id,
        category: 'Dessert',
        cuisine: 'American',
        difficulty: 'Hard',
        prepTime: 25,
        cookTime: 70,
        servings: 12,
        description: 'Dense, velvety smooth baked cheesecake made with Philadelphia cream cheese, Madagascar vanilla bean paste, and a buttery cinnamon graham cracker crust.',
        coverImage: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian'],
        ingredients: [
          { quantity: 900, unit: 'g', name: 'Full-Fat Cream Cheese', notes: 'Room temperature' },
          { quantity: 1, unit: 'cup', name: 'Granulated Sugar' },
          { quantity: 1, unit: 'cup', name: 'Sour Cream' },
          { quantity: 4, unit: 'large', name: 'Eggs', notes: 'Lightly beaten' },
          { quantity: 2, unit: 'cups', name: 'Graham Cracker Crumbs' },
          { quantity: 0.33, unit: 'cup', name: 'Melted Butter' },
          { quantity: 1, unit: 'pod', name: 'Madagascar Vanilla Bean', notes: 'Seeds scraped' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Mix graham cracker crumbs with melted butter and press firmly into the base of a 9-inch springform pan. Bake at 175°C for 10 minutes.', duration: 12 },
          { stepNumber: 2, description: 'Beat cream cheese and sugar on low speed until completely smooth without whipping air into the batter.', duration: 6 },
          { stepNumber: 3, description: 'Gently blend in sour cream, vanilla bean seeds, and eggs one at a time until just incorporated.', duration: 4 },
          { stepNumber: 4, description: 'Bake in a water bath at 150°C (300°F) for 65 minutes until edges are set with a slight center wobble. Cool in oven before refrigerating overnight.', duration: 70 },
        ],
      },
      {
        title: 'Punjabi Chole Bhature with Pickled Onions',
        creator: arjun._id,
        category: 'Lunch',
        cuisine: 'Indian',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 40,
        servings: 4,
        description: 'Tender dark chickpeas simmered in an earthy anardana and black tea infused spice gravy, accompanied by balloon-puffed golden bhature.',
        coverImage: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'Kabuli Chana (Chickpeas)', notes: 'Soaked overnight with black tea bag' },
          { quantity: 2, unit: 'cups', name: 'Maida (All-Purpose Flour)' },
          { quantity: 0.25, unit: 'cup', name: 'Semolina (Sooji)' },
          { quantity: 0.5, unit: 'cup', name: 'Yogurt' },
          { quantity: 1, unit: 'tbsp', name: 'Anardana (Dried Pomegranate Seeds)', notes: 'Coarsely ground' },
          { quantity: 2, unit: 'large', name: 'Onions and Tomatoes' },
          { quantity: 2, unit: 'tbsp', name: 'Chole Masala' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Pressure cook soaked chickpeas with black tea bag and whole spices until creamy and soft when pressed.', duration: 25 },
          { stepNumber: 2, description: 'Saute minced onions, ginger garlic paste, tomatoes, and chole masala until oil separates, then add boiled chickpeas and simmer to darken.', duration: 20 },
          { stepNumber: 3, description: 'Knead flour, semolina, yogurt, and baking powder into a soft dough. Rest 2 hours, roll into ovals.', duration: 10 },
          { stepNumber: 4, description: 'Deep fry bhature in smoking hot oil, gently pressing down until they puff like balloons into crisp golden clouds.', duration: 5 },
        ],
      },
      {
        title: 'Steamed Soft Idli with Vegetable Sambar',
        creator: arjun._id,
        category: 'Breakfast',
        cuisine: 'Indian',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        description: 'Feather-light steamed savory cakes made from fermented rice and black lentil batter, floating in piping hot lentil vegetable sambar.',
        coverImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Healthy'],
        ingredients: [
          { quantity: 3, unit: 'cups', name: 'Fermented Idli Batter' },
          { quantity: 1, unit: 'cup', name: 'Toor Dal (Yellow Pigeon Peas)' },
          { quantity: 1.5, unit: 'cups', name: 'Mixed Sambar Vegetables', notes: 'Drumsticks, shallots, pumpkin' },
          { quantity: 2, unit: 'tbsp', name: 'Homemade Sambar Powder' },
          { quantity: 1, unit: 'tbsp', name: 'Tamarind Pulp' },
          { quantity: 1, unit: 'tsp', name: 'Mustard Seeds and Curry Leaves' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Lightly grease idli plates with sesame oil. Spoon batter into depressions and steam on medium-high for 10 minutes until fluffy.', duration: 12 },
          { stepNumber: 2, description: 'Pressure cook toor dal until mushy. In a pot, cook drumsticks and shallots in tamarind water and sambar powder.', duration: 15 },
          { stepNumber: 3, description: 'Combine cooked dal with vegetables, season with sea salt, and simmer for 10 minutes.', duration: 10 },
          { stepNumber: 4, description: 'Temper with mustard seeds, dried red chilies, and curry leaves in ghee. Serve hot alongside steamed idlis and fresh coconut chutney.', duration: 4 },
        ],
      },
      {
        title: 'Roasted Campari Tomato Basil Soup',
        creator: sarah._id,
        category: 'Lunch',
        cuisine: 'Mediterranean',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 25,
        servings: 4,
        description: 'Slow-roasted Campari tomatoes and whole heads of garlic blended into a comforting soup finished with cold-pressed olive oil and sourdough croutons.',
        coverImage: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Healthy'],
        ingredients: [
          { quantity: 1, unit: 'kg', name: 'Ripe Campari or Roma Tomatoes', notes: 'Halved' },
          { quantity: 1, unit: 'head', name: 'Garlic', notes: 'Top sliced off' },
          { quantity: 1, unit: 'large', name: 'Yellow Onion', notes: 'Quartered' },
          { quantity: 2, unit: 'cups', name: 'Vegetable Broth' },
          { quantity: 1, unit: 'cup', name: 'Fresh Basil Leaves' },
          { quantity: 3, unit: 'tbsp', name: 'Extra Virgin Olive Oil' },
          { quantity: 2, unit: 'tbsp', name: 'Balsamic Vinegar' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Toss halved tomatoes, onions, and garlic head on a baking sheet with olive oil, salt, and pepper. Roast at 200°C for 30 minutes.', duration: 30 },
          { stepNumber: 2, description: 'Squeeze the caramelized soft garlic cloves out of their skins into a blender with the roasted tomatoes and onions.', duration: 3 },
          { stepNumber: 3, description: 'Add vegetable broth, balsamic vinegar, and fresh basil leaves. Puree until ultra-smooth and velvety.', duration: 3 },
          { stepNumber: 4, description: 'Warm in a saucepan, adjust seasoning, and serve with freshly cracked pepper and sourdough grilled cheese.', duration: 4 },
        ],
      },
      {
        title: 'Crispy Herbed Falafel Tahini Grain Bowl',
        creator: sarah._id,
        category: 'Lunch',
        cuisine: 'Mediterranean',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        description: 'Golden-crisp herbed chickpea falafels nestled on fluffy quinoa, massaged kale, roasted beets, cucumbers, and a creamy garlicky lemon tahini drizzle.',
        coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Healthy', 'High Protein'],
        ingredients: [
          { quantity: 2, unit: 'cups', name: 'Dried Chickpeas', notes: 'Soaked 12 hours (not canned)' },
          { quantity: 1, unit: 'cup', name: 'Fresh Parsley and Cilantro' },
          { quantity: 4, unit: 'cloves', name: 'Garlic' },
          { quantity: 1, unit: 'tbsp', name: 'Ground Cumin and Coriander' },
          { quantity: 2, unit: 'cups', name: 'Cooked Tricolor Quinoa' },
          { quantity: 0.33, unit: 'cup', name: 'Creamy Sesame Tahini' },
          { quantity: 2, unit: 'tbsp', name: 'Fresh Lemon Juice' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Pulse soaked chickpeas with fresh herbs, garlic, onions, spices, and baking powder in a food processor until fine meal consistency.', duration: 5 },
          { stepNumber: 2, description: 'Shape mixture into small patties or balls. Chill for 15 minutes to firm up.', duration: 15 },
          { stepNumber: 3, description: 'Pan-fry or deep-fry falafels at 180°C until deep brown and crunchy on the outside while tender green inside.', duration: 6 },
          { stepNumber: 4, description: 'Whisk tahini with lemon juice and ice water until pale and pourable. Assemble grain bowls and drizzle tahini.', duration: 4 },
        ],
      },
      {
        title: 'Genovese Basil Pesto Cavatappi with Pine Nuts',
        creator: elena._id,
        category: 'Dinner',
        cuisine: 'Italian',
        difficulty: 'Easy',
        prepTime: 12,
        cookTime: 10,
        servings: 4,
        description: 'Spiraled cavatappi corkscrew pasta coated in freshly pounded sweet Genovese basil pesto, toasted Italian pine nuts, pecorino sardo, and cherry tomatoes.',
        coverImage: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80',
        dietaryTags: ['Vegetarian', 'Quick Meal'],
        ingredients: [
          { quantity: 400, unit: 'g', name: 'Cavatappi Pasta' },
          { quantity: 3, unit: 'cups', name: 'Fresh Sweet Basil Leaves', notes: 'Packed' },
          { quantity: 0.33, unit: 'cup', name: 'Pine Nuts', notes: 'Lightly toasted' },
          { quantity: 2, unit: 'cloves', name: 'Garlic' },
          { quantity: 0.5, unit: 'cup', name: 'Extra Virgin Olive Oil', notes: 'Cold-pressed' },
          { quantity: 0.75, unit: 'cup', name: 'Parmigiano-Reggiano and Pecorino Sardo', notes: 'Finely grated' },
          { quantity: 1, unit: 'cup', name: 'Sweet Cherry Tomatoes', notes: 'Halved' },
        ],
        instructions: [
          { stepNumber: 1, description: 'Cook cavatappi in boiling salted water until al dente. Reserve 1/2 cup pasta cooking water.', duration: 9 },
          { stepNumber: 2, description: 'Pulse garlic, pine nuts, and sea salt in a food processor, then add basil leaves and stream olive oil until emulsified.', duration: 3 },
          { stepNumber: 3, description: 'Stir grated cheeses into pesto. Do not cook pesto to preserve the electric green color and fresh grassy fragrance.', duration: 2 },
          { stepNumber: 4, description: 'Toss hot pasta with pesto, cherry tomatoes, and a splash of reserved cooking water until creamy and glossy.', duration: 2 },
        ],
      },
    ];

    // Seed recipes with unique slugs and random likes
    const recipesToInsert = rawRecipes.map((r) => {
      const slug = createSlug(r.title);
      // Generate some likes by random users
      const randomLikers = users
        .filter(() => Math.random() > 0.4)
        .map((u) => u._id);

      return {
        ...r,
        slug,
        totalTime: r.prepTime + r.cookTime,
        likes: randomLikers,
        saves: randomLikers.slice(0, 2),
        published: true,
      };
    });

    const createdRecipes = await Recipe.insertMany(recipesToInsert);
    console.log(`[Seed] Created ${createdRecipes.length} recipes.`);

    // 3. Seed comments for key recipes
    const sampleComments = [
      {
        recipe: createdRecipes[0]._id,
        user: elena._id,
        content: 'The potato masala filling was so aromatic! The paper-thin crispness on the dosa is unmatched.',
      },
      {
        recipe: createdRecipes[0]._id,
        user: sarah._id,
        content: 'Loved this for a weekend brunch! Made it with coconut chutney and it disappeared in minutes.',
      },
      {
        recipe: createdRecipes[1]._id,
        user: mateo._id,
        content: 'That velvety cashew base gives it such a luxurious restaurant-quality texture. 10/10!',
      },
      {
        recipe: createdRecipes[4]._id,
        user: arjun._id,
        content: 'Used fresh chanterelles and tagliatelle. The wine reduction brings everything together wonderfully.',
      },
      {
        recipe: createdRecipes[6]._id,
        user: mei._id,
        content: 'The crackly shiny tops on these brownies are absolute perfection. Deep chocolate bliss.',
      },
    ];

    await Comment.insertMany(sampleComments);
    console.log(`[Seed] Created ${sampleComments.length} comments.`);

    // 4. Seed Newsletter subscribers
    await NewsletterSubscriber.insertMany([
      { email: 'foodie@savorly.com' },
      { email: 'chef.enthusiast@culinary.org' },
      { email: 'baker_jane@kitchen.net' },
    ]);
    console.log('[Seed] Created sample newsletter subscribers.');

    console.log('[Seed] Database seeding completed successfully! ✨');
  } catch (error) {
    console.error('[Seed] Database seed error:', error);
    throw error;
  }
};

// If run directly via CLI
if (process.argv[1]?.includes('seed.ts') || process.argv[1]?.includes('seed.js')) {
  seedDatabase()
    .then(async () => {
      await disconnectDB();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error(err);
      await disconnectDB();
      process.exit(1);
    });
}
