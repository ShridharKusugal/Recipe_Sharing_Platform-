import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button.js';
import { useAuth } from '../../context/AuthContext.js';
import { Sparkles, Utensils, Heart, ArrowRight, Award } from 'lucide-react';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthModal } = useAuth();

  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-12 lg:pb-24">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-paleGreen/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-accent-light/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-soft text-xs font-semibold text-darkGreen">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Community Recipe Sharing & Discovery</span>
            </div>

            {/* Editorial Heading */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-darkGreen tracking-tight leading-[1.08]">
              Good food. <br />
              <span className="text-primary italic font-normal">Great stories.</span> <br />
              Shared together.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed">
              Discover recipes worth making, share what you love, and find inspiration in every
              kitchen. From artisanal hand-pulled noodles to comforting rustic bakes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                onClick={() => navigate('/recipes')}
                variant="primary"
                size="lg"
                className="group"
              >
                <span>Explore Recipes</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={() => {
                  if (isAuthenticated) {
                    navigate('/create-recipe');
                  } else {
                    openAuthModal('login');
                  }
                }}
                variant="outline"
                size="lg"
              >
                <Utensils className="w-4 h-4 text-primary mr-1" />
                <span>Share Your Recipe</span>
              </Button>
            </div>

            {/* Community Stat Badges */}
            <div className="pt-6 border-t border-border/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">24+</p>
                <p className="text-xs text-text-muted mt-0.5">Curated Dishes</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">10</p>
                <p className="text-xs text-text-muted mt-0.5">Global Categories</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen">100%</p>
                <p className="text-xs text-text-muted mt-0.5">Community Driven</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image Collage Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main hero image */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lift border border-border">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
                  alt="Delicious culinary spread"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/70 via-transparent to-transparent" />

                {/* Floating Recipe Badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-surface/90 backdrop-blur-md border border-white/40 shadow-lift">
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-xl bg-paleGreen text-darkGreen">
                      <Award className="w-5 h-5 text-accent" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        Featured Taste
                      </p>
                      <h4 className="font-serif font-bold text-darkGreen text-sm sm:text-base line-clamp-1">
                        Crispy Masala Dosa with Spiced Potato
                      </h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -top-6 -right-4 sm:-right-6 bg-surface p-3.5 rounded-2xl border border-border shadow-lift flex items-center gap-3 max-w-[210px]"
              >
                <div className="w-10 h-10 rounded-full bg-accent-light text-accent flex items-center justify-center font-bold">
                  <Heart className="w-5 h-5 fill-accent" />
                </div>
                <div>
                  <p className="text-xs font-bold text-darkGreen">Over 1,200+</p>
                  <p className="text-[11px] text-text-muted">Home Cooks Inspired</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
