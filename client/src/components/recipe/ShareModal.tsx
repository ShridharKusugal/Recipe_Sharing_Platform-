import React, { useState } from 'react';
import { Modal } from '../ui/Modal.js';
import { Button } from '../ui/Button.js';
import { useToast } from '../../context/ToastContext.js';
import { Copy, Check, Share2, Link as LinkIcon } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipeTitle: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, recipeTitle }) => {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const shareUrl = window.location.href;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      showToast('Could not copy link.', 'error');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipeTitle,
          text: `Check out this delicious recipe on Savorly: ${recipeTitle}`,
          url: shareUrl,
        });
      } catch {}
    } else {
      handleCopy();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Recipe" maxWidth="sm">
      <div className="space-y-4">
        <p className="text-xs text-text-muted">
          Share <strong className="text-darkGreen">{recipeTitle}</strong> with fellow food lovers.
        </p>

        {/* Link Input with Copy button */}
        <div className="flex items-center gap-2 bg-background p-2 rounded-xl border border-border">
          <LinkIcon className="w-4 h-4 text-text-muted shrink-0 ml-1" />
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="w-full bg-transparent text-xs text-text focus:outline-none truncate"
          />
          <Button onClick={handleCopy} variant="primary" size="sm" className="shrink-0">
            {copied ? <Check className="w-3.5 h-3.5 mr-1" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </Button>
        </div>

        {/* Native Web Share API if supported */}
        {typeof navigator.share === 'function' && (
          <Button onClick={handleNativeShare} variant="outline" fullWidth size="md">
            <Share2 className="w-4 h-4 mr-2 text-primary" />
            <span>Share via apps...</span>
          </Button>
        )}
      </div>
    </Modal>
  );
};
