import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../ui/Avatar.js';
import { Button } from '../ui/Button.js';
import { useAuth } from '../../context/AuthContext.js';
import { userService } from '../../services/api.js';
import { useToast } from '../../context/ToastContext.js';
import { Users, MapPin, Sparkles, ArrowRight } from 'lucide-react';

interface CreatorItem {
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  recipesCount: number;
  followersCount: number;
}

export const CommunitySection: React.FC = () => {
  const { isAuthenticated, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [creators, setCreators] = useState<CreatorItem[]>([
    {
      name: 'Elena Rostova',
      username: 'chef_elena',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      bio: 'Italian culinary specialist celebrating rustic slow-cooked sauces and Mediterranean sunshine.',
      location: 'Florence, Italy',
      recipesCount: 5,
      followersCount: 142,
    },
    {
      name: 'Arjun Sharma',
      username: 'arjun_cooks',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: 'Spice alchemist exploring regional Indian heritage dishes, crisp dosas, and aromatic biryanis.',
      location: 'Bengaluru, India',
      recipesCount: 6,
      followersCount: 189,
    },
    {
      name: 'Mei Ling',
      username: 'noodle_art',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      bio: 'East Asian culinary adventurer, slow broth simmerer, and hand-pulled noodles enthusiast.',
      location: 'Tokyo, Japan',
      recipesCount: 4,
      followersCount: 120,
    },
    {
      name: 'Claire Dupont',
      username: 'claire_pastry',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Pastry chef dedicated to sourdough loaves, velvety custards, and chocolate brownies.',
      location: 'Paris, France',
      recipesCount: 4,
      followersCount: 165,
    },
  ]);

  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({});

  const handleFollow = async (username: string) => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    const isCurrentlyFollowing = followingMap[username] || false;
    setFollowingMap((prev) => ({ ...prev, [username]: !isCurrentlyFollowing }));

    try {
      const res = await userService.toggleFollow(username);
      setFollowingMap((prev) => ({ ...prev, [username]: res.isFollowing }));
      showToast(res.isFollowing ? `Following @${username}` : `Unfollowed @${username}`, 'success');

      // Update count
      setCreators((prev) =>
        prev.map((c) =>
          c.username === username ? { ...c, followersCount: res.followersCount } : c
        )
      );
    } catch (err: any) {
      setFollowingMap((prev) => ({ ...prev, [username]: isCurrentlyFollowing }));
      showToast(err.response?.data?.message || 'Could not update follow status.', 'error');
    }
  };

  return (
    <section id="community" className="py-12 sm:py-16 bg-surface/50 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-accent mb-2">
            <Users className="w-4 h-4 text-accent" />
            <span>Passionate Cooks</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-darkGreen">
            Made by kitchens everywhere.
          </h2>
          <p className="text-text-muted text-sm sm:text-base mt-2">
            Meet the culinary artists, home bakers, and flavor innovators sharing their kitchen
            passions with the Savorly community.
          </p>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator) => {
            const isFollowing = followingMap[creator.username] || false;
            return (
              <div
                key={creator.username}
                className="bg-surface rounded-2xl border border-border p-6 flex flex-col justify-between shadow-soft hover:shadow-lift transition-all duration-300 text-center"
              >
                <div>
                  <Link to={`/profile/${creator.username}`} className="inline-block group">
                    <Avatar
                      src={creator.avatar}
                      name={creator.name}
                      size="xl"
                      className="mx-auto mb-4 ring-4 ring-paleGreen/50 group-hover:scale-105 transition-transform"
                    />
                    <h3 className="font-serif font-bold text-lg text-darkGreen group-hover:text-primary transition-colors">
                      {creator.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-text-muted font-mono mb-2">@{creator.username}</p>

                  {creator.location && (
                    <p className="text-xs text-text-muted flex items-center justify-center gap-1 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      <span>{creator.location}</span>
                    </p>
                  )}

                  <p className="text-xs text-text-muted leading-relaxed line-clamp-3 mb-4">
                    "{creator.bio}"
                  </p>
                </div>

                <div className="pt-4 border-t border-border mt-auto">
                  <div className="flex items-center justify-around text-xs text-text-muted mb-4 font-medium">
                    <span>
                      <strong className="text-darkGreen block text-sm font-bold">
                        {creator.recipesCount}
                      </strong>
                      Recipes
                    </span>
                    <span>
                      <strong className="text-darkGreen block text-sm font-bold">
                        {creator.followersCount}
                      </strong>
                      Followers
                    </span>
                  </div>

                  <Button
                    onClick={() => handleFollow(creator.username)}
                    variant={isFollowing ? 'outline' : 'primary'}
                    size="sm"
                    fullWidth
                  >
                    {isFollowing ? 'Following' : '+ Follow'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Community CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/community"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface border border-border text-sm font-semibold text-darkGreen hover:bg-paleGreen/40 hover:border-primary transition-colors shadow-sm"
          >
            <span>Explore Full Community Hub & All Chefs</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
};
