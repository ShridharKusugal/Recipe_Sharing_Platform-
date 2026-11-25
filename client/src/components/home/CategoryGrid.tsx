import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Category } from '../../types/index.js';
import { ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  categories: Category[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  const navigate = useNavigate();

  return (
    <section id="categories" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-accent">
              Culinary Exploration
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen mt-1">
              Browse by Category
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-text-muted text-sm max-w-md">
              From breakfast staples to comforting dinners and sweet weekend bakes, explore dishes
              crafted for every mood.
            </p>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-darkGreen transition-colors uppercase tracking-wider"
            >
              <span>Explore All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => navigate(`/recipes?category=${encodeURIComponent(cat.name)}`)}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer shadow-soft border border-border"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/85 via-darkGreen/30 to-transparent group-hover:from-darkGreen/90 transition-colors" />

              <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                <span className="text-xs font-medium text-paleGreen/90">{cat.count} recipes</span>
                <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight group-hover:text-paleGreen transition-colors">
                  {cat.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
