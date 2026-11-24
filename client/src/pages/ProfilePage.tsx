import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { userService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { useToast } from '../context/ToastContext.js';
import { Avatar } from '../components/ui/Avatar.js';
import { Button } from '../components/ui/Button.js';
import { Modal } from '../components/ui/Modal.js';
import { RecipeCard } from '../components/recipe/RecipeCard.js';
import { EmptyState } from '../components/ui/EmptyState.js';
import { RecipeCardSkeleton } from '../components/ui/LoadingSkeleton.js';
import {
  MapPin,
  Calendar,
  BookOpen,
  Bookmark,
  Edit3,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser, isAuthenticated, openAuthModal, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'recipes' | 'saved' | 'about'>('recipes');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const [editCover, setEditCover] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // TanStack Query to fetch user profile & recipes
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['profile', username],
    queryFn: () => userService.getProfile(username!),
    enabled: !!username,
  });

  const profile = data?.profile;
  const userRecipes = data?.recipes || [];

  // Query saved recipes if current user viewing own profile
  const isOwnProfile =
    currentUser &&
    (currentUser.username.toLowerCase() === username?.toLowerCase() ||
      profile?.id === currentUser.id ||
      profile?.id === currentUser._id);

  const { data: savedRecipes = [] } = useQuery({
    queryKey: ['savedRecipes', username],
    queryFn: () => userService.getMySaved(),
    enabled: !!isOwnProfile && activeTab === 'saved',
  });

  // Follow State
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);

  React.useEffect(() => {
    if (profile) {
      setIsFollowing(profile.isFollowing || false);
      setFollowersCount(profile.followersCount || 0);

      setEditName(profile.name);
      setEditBio(profile.bio || '');
      setEditAvatar(profile.avatar);
      setEditCover(profile.coverImage || '');
      setEditLocation(profile.location || '');
    }
  }, [profile]);

  const handleFollow = async () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    const prevFollowing = isFollowing;
    const prevCount = followersCount;

    setIsFollowing(!prevFollowing);
    setFollowersCount(prevFollowing ? Math.max(0, prevCount - 1) : prevCount + 1);

    try {
      const res = await userService.toggleFollow(username!);
      setIsFollowing(res.isFollowing);
      setFollowersCount(res.followersCount);
      showToast(res.isFollowing ? `Following @${username}` : `Unfollowed @${username}`, 'success');
    } catch {
      setIsFollowing(prevFollowing);
      setFollowersCount(prevCount);
      showToast('Could not update follow status.', 'error');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingProfile(true);
      await updateProfile({
        name: editName,
        bio: editBio,
        avatar: editAvatar,
        coverImage: editCover,
        location: editLocation,
      });
      showToast('Profile updated successfully!', 'success');
      setIsEditModalOpen(false);
      refetch();
    } catch {
      showToast('Could not update profile.', 'error');
    } finally {
      setIsSavingProfile(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-8">
        <div className="h-48 w-full bg-stone-200/70 rounded-3xl animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-darkGreen">Creator Not Found</h2>
        <p className="text-text-muted text-sm">We could not locate this culinary creator profile.</p>
        <Link to="/recipes">
          <Button variant="primary" size="md">
            Discover Recipes
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-10 space-y-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Card Header */}
        <div className="bg-surface rounded-3xl border border-border overflow-hidden shadow-soft-lg">
          {/* Cover Photo */}
          <div className="relative h-44 sm:h-64 w-full bg-stone-200 overflow-hidden">
            <img
              src={profile.coverImage || 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=80'}
              alt="Profile cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-darkGreen/60 via-transparent to-transparent" />
          </div>

          {/* Profile Details Container */}
          <div className="p-6 sm:p-10 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20 mb-6">
              {/* Avatar + Name */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <Avatar
                  src={profile.avatar}
                  name={profile.name}
                  size="xl"
                  className="w-24 h-24 sm:w-28 sm:h-28 ring-4 ring-surface shadow-lift"
                />
                <div className="space-y-1">
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-darkGreen leading-tight">
                    {profile.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-text-muted font-mono">@{profile.username}</p>
                </div>
              </div>

              {/* Actions: Follow / Edit */}
              <div className="flex items-center gap-3">
                {isOwnProfile ? (
                  <Button onClick={() => setIsEditModalOpen(true)} variant="outline" size="sm">
                    <Edit3 className="w-4 h-4 mr-1.5" />
                    <span>Edit Profile</span>
                  </Button>
                ) : (
                  <Button
                    onClick={handleFollow}
                    variant={isFollowing ? 'outline' : 'primary'}
                    size="sm"
                  >
                    {isFollowing ? 'Following' : '+ Follow'}
                  </Button>
                )}
              </div>
            </div>

            {/* Bio & Details */}
            <div className="space-y-4 max-w-3xl">
              {profile.bio && (
                <p className="text-sm sm:text-base text-text leading-relaxed">{profile.bio}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted font-medium pt-1">
                {profile.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {profile.location}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Joined {new Date(profile.createdAt || Date.now()).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-primary" />
                  {profile.recipeCount} Published Recipes
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-accent" />
                  {followersCount} Followers
                </span>
              </div>
            </div>

            {/* Profile Navigation Tabs */}
            <div className="flex items-center gap-2 border-t border-border mt-8 pt-4">
              <button
                onClick={() => setActiveTab('recipes')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === 'recipes'
                    ? 'bg-paleGreen text-darkGreen'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Recipes ({userRecipes.length})</span>
              </button>

              {isOwnProfile && (
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    activeTab === 'saved'
                      ? 'bg-paleGreen text-darkGreen'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  <span>Saved Collection</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'recipes' && (
          <div>
            {userRecipes.length === 0 ? (
              <EmptyState
                title="No recipes published yet"
                description={
                  isOwnProfile
                    ? 'Start sharing your signature culinary dishes with the world.'
                    : `@${profile.username} has not published any recipes yet.`
                }
                actionLabel={isOwnProfile ? 'Share Your First Recipe' : undefined}
                onAction={isOwnProfile ? () => (window.location.href = '/create-recipe') : undefined}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {userRecipes.map((recipe) => (
                  <RecipeCard key={recipe._id} recipe={recipe} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && isOwnProfile && (
          <div>
            {savedRecipes.length === 0 ? (
              <EmptyState
                title="No saved recipes yet"
                description="Save recipes as you discover them to build your personal cookbook."
                actionLabel="Explore Recipes"
                onAction={() => (window.location.href = '/recipes')}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {savedRecipes.map((recipe) => (
                  <RecipeCard key={recipe._id} recipe={recipe} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Profile">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Display Name</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Bio</label>
            <textarea
              rows={3}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              placeholder="Tell other cooks about your culinary specialties..."
              className="w-full p-3 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Location</label>
            <input
              type="text"
              value={editLocation}
              onChange={(e) => setEditLocation(e.target.value)}
              placeholder="e.g. Florence, Italy"
              className="w-full px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Avatar Image URL</label>
            <input
              type="url"
              value={editAvatar}
              onChange={(e) => setEditAvatar(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Cover Image URL</label>
            <input
              type="url"
              value={editCover}
              onChange={(e) => setEditCover(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary font-mono"
            />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="primary" fullWidth size="md" isLoading={isSavingProfile}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
