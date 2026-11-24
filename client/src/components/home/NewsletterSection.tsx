import React, { useState } from 'react';
import { newsletterService } from '../../services/api.js';
import { Button } from '../ui/Button.js';
import { useToast } from '../../context/ToastContext.js';
import { Mail, CheckCircle2, Sparkles } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await newsletterService.subscribe(email);
      setIsSubscribed(true);
      showToast(res.message || 'Subscribed successfully!', 'success');
      setEmail('');
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Could not subscribe right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-darkGreen text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-lift border border-darkGreen">
          {/* Subtle background circles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-paleGreen text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Savorly Seasonal Dispatch
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              A little inspiration for your kitchen.
            </h2>

            <p className="text-white/80 text-sm sm:text-base mt-3 mb-8 leading-relaxed">
              Every Sunday morning: handpicked recipes, culinary techniques, seasonal produce guides,
              and stories from creators around the globe.
            </p>

            {isSubscribed ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex items-center justify-center gap-3 text-paleGreen font-medium text-sm sm:text-base">
                <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                <span>You're subscribed! Keep an eye on your inbox this Sunday morning.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/50">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-10 pr-4 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white/20 transition-all"
                  />
                </div>
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  isLoading={isSubmitting}
                  className="shrink-0"
                >
                  Subscribe
                </Button>
              </form>
            )}

            <p className="text-xs text-white/50 mt-4">
              No spam. No promotional noise. Unsubscribe whenever you wish.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
