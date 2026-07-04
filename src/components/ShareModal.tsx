"use client";

import { useState } from "react";
import { Check, Copy, Share2, X } from "lucide-react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  roadmapId: string;
}

export default function ShareModal({ isOpen, onClose, roadmapId }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/result/${roadmapId}`
      : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-2xl transition-all">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">
            <Share2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Share Learning Roadmap</h3>
            <p className="text-xs text-neutral-400">
              Anyone with this link can view the progress and details
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-lg bg-neutral-950 p-2 border border-white/5">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-transparent px-2 py-1 text-sm text-neutral-300 focus:outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors duration-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="text-center text-xs text-neutral-500 pt-2 border-t border-white/5">
            You can bookmark this URL to return to your roadmap at any time.
          </div>
        </div>
      </div>
    </div>
  );
}
