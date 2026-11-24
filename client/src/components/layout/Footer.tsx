import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Instagram, Twitter, Youtube, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center text-sm font-serif">
                🌿
              </span>
              <span className="font-serif text-2xl font-bold text-darkGreen">Savorly</span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              Cook something beautiful. A community recipe-sharing platform where passionate home
              cooks and chefs discover, create, and celebrate food together.
            </p>
            <div className="flex items-center gap-3 text-text-muted pt-2">
              <a href="#" className="p-2 rounded-full hover:text-primary hover:bg-paleGreen/40 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full hover:text-primary hover:bg-paleGreen/40 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full hover:text-primary hover:bg-paleGreen/40 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full hover:text-primary hover:bg-paleGreen/40 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Discover Links */}
          <div>
            <h4 className="font-serif font-bold text-darkGreen text-base mb-4">Discover</h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li>
                <Link to="/recipes" className="hover:text-primary transition-colors">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link to="/recipes?sort=popular" className="hover:text-primary transition-colors">
                  Trending Dishes
                </Link>
              </li>
              <li>
                <Link to="/recipes?sort=quickest" className="hover:text-primary transition-colors">
                  Quick 30-Min Dinners
                </Link>
              </li>
              <li>
                <Link to="/recipes?dietary=Vegetarian" className="hover:text-primary transition-colors">
                  Vegetarian Staples
                </Link>
              </li>
              <li>
                <Link to="/recipes?dietary=Vegan" className="hover:text-primary transition-colors">
                  Plant-Powered Vegan
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="font-serif font-bold text-darkGreen text-base mb-4">Cuisines</h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li>
                <Link to="/recipes?cuisine=Indian" className="hover:text-primary transition-colors">
                  Regional Indian Heritage
                </Link>
              </li>
              <li>
                <Link to="/recipes?cuisine=Italian" className="hover:text-primary transition-colors">
                  Artisanal Italian Pastas & Pizzas
                </Link>
              </li>
              <li>
                <Link to="/recipes?cuisine=Asian" className="hover:text-primary transition-colors">
                  East Asian Broths & Noodles
                </Link>
              </li>
              <li>
                <Link to="/recipes?cuisine=Mediterranean" className="hover:text-primary transition-colors">
                  Fresh Mediterranean Salads
                </Link>
              </li>
              <li>
                <Link to="/recipes?cuisine=Mexican" className="hover:text-primary transition-colors">
                  Authentic Mexican Street Tacos
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Legal */}
          <div>
            <h4 className="font-serif font-bold text-darkGreen text-base mb-4">Community</h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li>
                <Link to="/create-recipe" className="hover:text-primary transition-colors">
                  Submit a Recipe
                </Link>
              </li>
              <li>
                <Link to="/#community" className="hover:text-primary transition-colors">
                  Featured Home Chefs
                </Link>
              </li>
              <li>
                <a href="#newsletter" className="hover:text-primary transition-colors">
                  Culinary Newsletter
                </a>
              </li>
              <li>
                <span className="text-text-muted/80">Privacy Policy & Terms</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-4">
          <p>© {new Date().getFullYear()} Savorly Inc. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <Heart className="w-3.5 h-3.5 text-accent fill-accent" /> for the love of good food.
          </p>
        </div>
      </div>
    </footer>
  );
};
