import React, { useState, useEffect } from 'react';
import { Comment } from '../../types/index.js';
import { commentService } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.js';
import { useToast } from '../../context/ToastContext.js';
import { Avatar } from '../ui/Avatar.js';
import { Button } from '../ui/Button.js';
import { MessageSquare, Trash2, Send } from 'lucide-react';

interface CommentSectionProps {
  recipeId: string;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ recipeId }) => {
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await commentService.getRecipeComments(recipeId);
        setComments(data);
      } catch (err) {
        console.error('Failed to load comments', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [recipeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }

    if (!content.trim()) return;

    try {
      setIsSubmitting(true);
      const newComment = await commentService.addComment(recipeId, content.trim());
      setComments((prev) => [newComment, ...prev]);
      setContent('');
      showToast('Comment posted successfully!', 'success');
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Could not post comment.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    try {
      await commentService.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      showToast('Comment deleted', 'success');
    } catch (err) {
      showToast('Could not delete comment.', 'error');
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8 shadow-soft space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-border">
        <MessageSquare className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-2xl font-bold text-darkGreen">
          Kitchen Notes & Comments ({comments.length})
        </h3>
      </div>

      {/* New comment input */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            isAuthenticated
              ? 'Share your tips, variations, or how this dish turned out...'
              : 'Sign in to share kitchen tips or feedback...'
          }
          className="w-full p-4 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            disabled={!content.trim()}
          >
            <Send className="w-3.5 h-3.5 mr-1.5" />
            <span>Post Comment</span>
          </Button>
        </div>
      </form>

      {/* Comments List */}
      {isLoading ? (
        <p className="text-xs text-text-muted">Loading comments...</p>
      ) : comments.length === 0 ? (
        <div className="text-center py-6 text-text-muted text-sm border-t border-dashed border-border">
          No comments yet. Be the first to cook and leave a note!
        </div>
      ) : (
        <div className="space-y-4 pt-2">
          {comments.map((comment) => {
            const isOwner = user && (user.id === comment.user._id || user._id === comment.user._id);
            return (
              <div
                key={comment._id}
                className="p-4 rounded-xl bg-background/60 border border-border flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <Avatar src={comment.user?.avatar} name={comment.user?.name || 'User'} size="sm" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-darkGreen text-xs">{comment.user?.name}</span>
                      <span className="text-[11px] text-text-muted">
                        @{comment.user?.username}
                      </span>
                      <span className="text-[10px] text-text-muted">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-text leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>

                {isOwner && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="p-1 rounded text-text-muted hover:text-rose-600 transition-colors"
                    title="Delete comment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
