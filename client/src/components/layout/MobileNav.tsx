import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.js';
import { Button } from '../ui/Button.js';
import { Avatar } from '../ui/Avatar.js';
import {
  X,
  Compass,
  BookOpen,
  Bookmark,
  PlusCircle,
  User as UserIcon,
  LogOut,
  Sparkles,
  Layers,
  Users,
} from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-darkGreen/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-surface p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center text-sm font-serif">
                    🌿
                  </span>
                  <span className="font-serif text-xl font-bold text-darkGreen">Savorly</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full text-text-muted hover:text-text hover:bg-paleGreen/40"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User info if logged in */}
              {isAuthenticated && user && (
                <div className="py-4 border-b border-border flex items-center gap-3">
                  <Avatar src={user.avatar} name={user.name} size="md" />
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-darkGreen truncate">{user.name}</p>
                    <p className="text-xs text-text-muted truncate">@{user.username}</p>
                  </div>
                </div>
              )}

              {/* Nav Links */}
              <nav className="py-4 space-y-1">
                <Link
                  to="/discover"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                >
                  <Compass className="w-5 h-5 text-primary" />
                  <span>Discover</span>
                </Link>

                <Link
                  to="/recipes"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                >
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span>Explore Recipes</span>
                </Link>

                <Link
                  to="/categories"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                >
                  <Layers className="w-5 h-5 text-primary" />
                  <span>Categories</span>
                </Link>

                <Link
                  to="/community"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                >
                  <Users className="w-5 h-5 text-primary" />
                  <span>Community</span>
                </Link>

                <Link
                  to="/saved"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                >
                  <Bookmark className="w-5 h-5 text-primary" />
                  <span>Saved Recipes</span>
                </Link>

                {isAuthenticated && user && (
                  <Link
                    to={`/profile/${user.username}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-medium text-text hover:bg-paleGreen/40 hover:text-primary transition-colors"
                  >
                    <UserIcon className="w-5 h-5 text-primary" />
                    <span>My Profile</span>
                  </Link>
                )}
              </nav>

              {/* Add Recipe Action */}
              <div className="pt-2">
                <Button
                  onClick={() => {
                    onClose();
                    if (isAuthenticated) {
                      navigate('/create-recipe');
                    } else {
                      openAuthModal('login');
                    }
                  }}
                  variant="primary"
                  fullWidth
                  size="md"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  <span>Share Your Recipe</span>
                </Button>
              </div>
            </div>

            {/* Bottom Auth CTA */}
            <div className="pt-6 border-t border-border">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 text-sm font-semibold transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => {
                      onClose();
                      openAuthModal('login');
                    }}
                    variant="outline"
                    fullWidth
                    size="md"
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      onClose();
                      openAuthModal('register');
                    }}
                    variant="accent"
                    fullWidth
                    size="md"
                  >
                    <Sparkles className="w-4 h-4 mr-1.5" />
                    Join Community
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
