import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { recipeService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { Avatar } from '../components/ui/Avatar.js';
import { Button } from '../components/ui/Button.js';
import { Badge } from '../components/ui/Badge.js';
import {
  Users,
  Sparkles,
  Heart,
  BookOpen,
  MapPin,
  Check,
  UserPlus,
  PlusCircle,
  Quote,
  Star,
  ArrowRight,
} from 'lucide-react';

interface CreatorProfile {
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location: string;
  specialty: string;
  recipeCount: number;
  followersCount: number;
}

const FEATURED_CREATORS: CreatorProfile[] = [
  {
    name: 'Elena Rostova',
    username: 'chef_elena',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=1600&q=80',
    bio: 'Italian culinary specialist celebrating rustic slow-cooked sauces, hand-rolled pastas, and Mediterranean sunshine.',
    location: 'Florence, Italy',
    specialty: 'Handmade Pasta & Rustic Italian',
    recipeCount: 8,
    followersCount: 1420,
  },
  {
    name: 'Arjun Sharma',
    username: 'arjun_cooks',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1600&q=80',
    bio: 'Spice alchemist exploring regional Indian heritage dishes, crisp fermented dosas, and slow dum biryanis.',
    location: 'Bengaluru, India',
    specialty: 'Regional Indian & Spices',
    recipeCount: 9,
    followersCount: 1890,
  },
  {
    name: 'Mei Ling',
    username: 'noodle_art',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1600&q=80',
    bio: 'East Asian culinary adventurer, rich tonkotsu broth simmerer, hand-pulled noodles enthusiast, and dumpling master.',
    location: 'Tokyo, Japan',
    specialty: 'Hand-Pulled Noodles & Broths',
    recipeCount: 6,
    followersCount: 2150,
  },
  {
    name: 'Claire Dupont',
    username: 'claire_pastry',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1600&q=80',
    bio: 'Pastry chef and baker. Dedicated to sourdough loaves, velvety custards, brioche buns, and warm chocolate brownies.',
    location: 'Paris, France',
    specialty: 'Artisanal Breads & Viennoiserie',
    recipeCount: 5,
    followersCount: 1670,
  },
  {
    name: 'Mateo Silva',
    username: 'mateo_tacos',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1600&q=80',
    bio: 'Street-food passionate. Charred chiles, fresh lime, handmade heirloom corn tortillas, and smoky salsas.',
    location: 'Oaxaca, Mexico',
    specialty: 'Mexican Street Tacos & Salsas',
    recipeCount: 4,
    followersCount: 1310,
  },
  {
    name: 'Sofia Al-Mansoor',
    username: 'chef_sofia',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80',
    bio: 'Mediterranean and Levantine cook celebrating velvety hummus, crisp herbed falafels, sumac, and warm flatbreads.',
    location: 'Beirut, Lebanon',
    specialty: 'Levantine Mezze & Grain Bowls',
    recipeCount: 4,
    followersCount: 1540,
  },
];

const COMMUNITY_REVIEWS = [
  {
    name: 'Ananya Deshmukh',
    recipe: 'Crispy South Indian Masala Dosa',
    quote: 'The potato masala filling was so authentic and aromatic! Achieving that paper-thin golden crunch at home was a dream come true.',
    rating: 5,
    date: '2 days ago',
  },
  {
    name: 'Marco Bellini',
    recipe: 'Classic Roman Spaghetti Carbonara',
    quote: 'Finally a recipe that strictly respects traditional carbonara without cream or garlic! The guanciale rendering step is perfection.',
    rating: 5,
    date: '4 days ago',
  },
  {
    name: 'Kenji Takahashi',
    recipe: 'Rich Tonkotsu-Style Ramen with Marinated Egg',
    quote: 'The soy-mirin marinade for the eggs yielded jammy, flavorful yolks that complemented the velvety broth beautifully.',
    rating: 5,
    date: '1 week ago',
  },
];

export const CommunityPage: React.FC = () => {
  const { isAuthenticated, openAuthModal } = useAuth();
  const navigate = useNavigate();

  // Local follow state
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({
    chef_elena: false,
    arjun_cooks: true,
    noodle_art: false,
    claire_pastry: false,
    mateo_tacos: false,
    chef_sofia: false,
  });

  const toggleFollow = (username: string) => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    setFollowingMap((prev) => ({
      ...prev,
      [username]: !prev[username],
    }));
  };

  // Fetch top community spotlight recipes
  const { data: recipesData } = useQuery({
    queryKey: ['community-spotlight-recipes'],
    queryFn: () => recipeService.getAll({ sort: 'popular', limit: 4 }),
  });

  const spotlightRecipes = recipesData?.recipes || [];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Editorial Header */}
      <section className="bg-surface border-b border-border py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paleGreen text-darkGreen text-xs font-bold uppercase tracking-widest mb-3">
              <Users className="w-3.5 h-3.5 text-primary" />
              The Savorly Kitchen Community
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-darkGreen tracking-tight mb-4">
              Where Kitchens Meet Stories
            </h1>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              Food is never just ingredients in a pot — it is heritage, patience, memories, and shared tables.
              Connect with passionate cooks, follow culinary creators, and share your own recipes with food lovers worldwide.
            </p>
          </div>

          {/* Community Metrics Banner */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-background border border-border">
            <div className="text-center sm:text-left">
              <span className="block font-serif text-3xl font-bold text-darkGreen">36+</span>
              <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
                Tested Recipes
              </span>
            </div>
            <div className="text-center sm:text-left">
              <span className="block font-serif text-3xl font-bold text-darkGreen">6</span>
              <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
                Featured Master Chefs
              </span>
            </div>
            <div className="text-center sm:text-left">
              <span className="block font-serif text-3xl font-bold text-darkGreen">100%</span>
              <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
                Verified Ingredients
              </span>
            </div>
            <div className="text-center sm:text-left">
              <span className="block font-serif text-3xl font-bold text-primary">4.9 ★</span>
              <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
                Community Satisfaction
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Creators Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">
              Featured Culinary Creators
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Follow leading recipe developers to get inspired and discover their latest kitchen creations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_CREATORS.map((creator) => {
            const isFollowing = followingMap[creator.username];
            return (
              <motion.div
                key={creator.username}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-surface rounded-2xl overflow-hidden border border-border shadow-soft flex flex-col justify-between"
              >
                <div>
                  {/* Cover banner */}
                  <div className="relative h-28 bg-paleGreen overflow-hidden">
                    <img
                      src={creator.coverImage}
                      alt={creator.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/50 to-transparent" />
                  </div>

                  {/* Creator Info */}
                  <div className="px-5 pb-5 -mt-10 relative">
                    <div className="flex items-end justify-between mb-3">
                      <div className="ring-4 ring-surface rounded-full">
                        <Avatar src={creator.avatar} name={creator.name} size="lg" />
                      </div>
                      <button
                        onClick={() => toggleFollow(creator.username)}
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          isFollowing
                            ? 'bg-paleGreen text-darkGreen border border-primary/30'
                            : 'bg-primary text-white hover:bg-darkGreen shadow-sm'
                        }`}
                      >
                        {isFollowing ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-primary" />
                            <span>Following</span>
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Follow</span>
                          </>
                        )}
                      </button>
                    </div>

                    <Link
                      to={`/profile/${creator.username}`}
                      className="group/name block"
                    >
                      <h3 className="font-serif font-bold text-xl text-darkGreen group-hover/name:text-primary transition-colors">
                        {creator.name}
                      </h3>
                      <p className="text-xs text-text-muted">@{creator.username}</p>
                    </Link>

                    <div className="flex items-center gap-1 text-xs text-text-muted mt-2">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span>{creator.location}</span>
                    </div>

                    <p className="text-xs text-text mt-3 line-clamp-2 leading-relaxed">
                      {creator.bio}
                    </p>

                    <div className="mt-3 inline-block">
                      <span className="px-2.5 py-1 rounded-md bg-paleGreen/70 text-darkGreen text-[11px] font-semibold">
                        {creator.specialty}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-background/50 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-text-muted">
                    <strong className="text-darkGreen">{creator.recipeCount}</strong> Recipes
                  </span>
                  <span className="text-text-muted">
                    <strong className="text-darkGreen">
                      {(creator.followersCount + (isFollowing ? 1 : 0)).toLocaleString()}
                    </strong> Followers
                  </span>
                  <Link
                    to={`/profile/${creator.username}`}
                    className="text-primary font-semibold hover:underline"
                  >
                    View Kitchen →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Community Spotlight Recipes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Trending Among Cooks
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen mt-1">
              Community Recipe Spotlight
            </h2>
          </div>
          <Link
            to="/recipes?sort=popular"
            className="text-sm font-semibold text-primary hover:text-darkGreen flex items-center gap-1"
          >
            <span>See all popular recipes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {spotlightRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Community Stories & Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-surface rounded-3xl border border-border p-8 sm:p-12 shadow-soft">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-bold tracking-widest text-primary">
              Real Kitchen Notes
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen mt-1 mb-2">
              Stories from Home Cooks
            </h2>
            <p className="text-sm text-text-muted">
              Here is what passionate cooks in our community are saying after making these recipes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMUNITY_REVIEWS.map((review) => (
              <div
                key={review.recipe}
                className="bg-background rounded-2xl p-6 border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-accent mb-3">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-primary/30 mb-2" />
                  <p className="text-xs sm:text-sm text-text leading-relaxed italic">
                    "{review.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/80">
                  <p className="text-xs font-bold text-darkGreen">{review.name}</p>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    on <span className="font-semibold text-primary">{review.recipe}</span> • {review.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Recipe CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-darkGreen text-white p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-paleGreen">
              Your Kitchen Has a Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              Share Your Signature Dish with Savorly
            </h2>
            <p className="text-sm sm:text-base text-paleGreen/90 leading-relaxed mb-8">
              Whether it is a treasured family secret, a weekend baking breakthrough, or a 15-minute
              weeknight saver, publish it with detailed ingredients and step-by-step instructions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="accent"
                size="lg"
                onClick={() => {
                  if (isAuthenticated) {
                    navigate('/create-recipe');
                  } else {
                    openAuthModal('register');
                  }
                }}
              >
                <PlusCircle className="w-5 h-5 mr-2" />
                <span>Publish Your Recipe</span>
              </Button>
              <Link
                to="/recipes"
                className="px-6 py-3 rounded-xl border border-white/30 text-white font-medium hover:bg-white/10 transition-colors text-sm"
              >
                Browse Community Recipes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
