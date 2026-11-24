import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.js';
import { Button } from '../ui/Button.js';
import { Avatar } from '../ui/Avatar.js';
import { MobileNav } from './MobileNav.js';
import {
  Bookmark,
  PlusCircle,
  Search,
  Menu,
  User as UserIcon,
  BookOpen,
  LogOut,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Discover', path: '/' },
    { label: 'Recipes', path: '/recipes' },
    { label: 'Categories', path: '/#categories' },
    { label: 'Community', path: '/#community' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path.startsWith('/#')) return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-surface/90 backdrop-blur-md shadow-soft border-b border-border py-3'
            : 'bg-background/80 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center text-lg font-serif shadow-sm group-hover:scale-105 transition-transform">
                🌿
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-darkGreen">
                  Savorly
                </span>
                <span className="text-[10px] tracking-widest text-text-muted uppercase font-sans font-medium -mt-1 hidden sm:block">
                  Cook Something Beautiful
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-darkGreen bg-paleGreen font-semibold'
                      : 'text-text hover:text-primary hover:bg-paleGreen/40'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Action Icons & Auth */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Quick Search Button */}
              <Link
                to="/recipes"
                className="p-2 rounded-full text-text hover:text-primary hover:bg-paleGreen/40 transition-colors"
                title="Search recipes"
              >
                <Search className="w-5 h-5" />
              </Link>

              {/* Saved Recipes shortcut */}
              <Link
                to="/saved"
                className="p-2 rounded-full text-text hover:text-primary hover:bg-paleGreen/40 transition-colors"
                title="Saved recipes"
              >
                <Bookmark className="w-5 h-5" />
              </Link>

              {/* Add Recipe Button */}
              <Button
                onClick={() => {
                  if (isAuthenticated) {
                    navigate('/create-recipe');
                  } else {
                    openAuthModal('login');
                  }
                }}
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Share Recipe</span>
              </Button>

              {/* User Avatar & Dropdown or Login CTA */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:bg-paleGreen/50 transition-colors focus:outline-none"
                  >
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <ChevronDown className="w-3.5 h-3.5 text-text-muted hidden sm:block" />
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-surface rounded-2xl shadow-lift border border-border py-2 z-50">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-bold text-darkGreen truncate">{user.name}</p>
                        <p className="text-xs text-text-muted truncate">@{user.username}</p>
                      </div>

                      <div className="py-1">
                        <Link
                          to={`/profile/${user.username}`}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-text hover:bg-paleGreen/50 transition-colors"
                        >
                          <UserIcon className="w-4 h-4 text-primary" />
                          <span>My Profile</span>
                        </Link>

                        <Link
                          to={`/profile/${user.username}?tab=recipes`}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-text hover:bg-paleGreen/50 transition-colors"
                        >
                          <BookOpen className="w-4 h-4 text-primary" />
                          <span>My Recipes</span>
                        </Link>

                        <Link
                          to="/saved"
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-text hover:bg-paleGreen/50 transition-colors"
                        >
                          <Bookmark className="w-4 h-4 text-primary" />
                          <span>Saved Recipes</span>
                        </Link>
                      </div>

                      <div className="pt-1 border-t border-border">
                        <button
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center gap-2.5 w-full px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => openAuthModal('login')}
                    variant="ghost"
                    size="sm"
                    className="hidden sm:inline-flex"
                  >
                    Sign In
                  </Button>
                  <Button onClick={() => openAuthModal('register')} variant="accent" size="sm">
                    Join Savorly
                  </Button>
                </div>
              )}

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileOpen(true)}
                className="p-2 rounded-xl text-text hover:bg-paleGreen/50 transition-colors md:hidden"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
};
