"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, Music } from "lucide-react";
import type { MoodHistoryEntry } from "@/types";

function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export function MoodHistory({ entries }: { entries: MoodHistoryEntry[] }) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 h-fit sticky top-24"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-brand-400" />
        <h3 className="font-semibold text-white">Mood History</h3>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-8">
          <Music className="w-8 h-8 text-[var(--muted-foreground)] mx-auto mb-2 opacity-30" />
          <p className="text-sm text-[var(--muted-foreground)]">
            Your playlist history will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.id}
              className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors border border-transparent hover:border-[var(--border)]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: entry.moodColor }}
                  />
                  <span className="text-sm font-medium text-white truncate">
                    {entry.moodLabel}
                  </span>
                </div>
                <span className="text-xs text-[var(--muted-foreground)] flex-shrink-0">
                  {timeAgo(entry.createdAt)}
                </span>
              </div>

              <p className="text-xs text-[var(--muted-foreground)] mt-1 line-clamp-2 pl-[18px]">
                &ldquo;{entry.moodText}&rdquo;
              </p>

              {entry.playlistUrl && (
                <a
                  href={entry.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-spotify-green hover:underline mt-1.5 pl-[18px]"
                >
                  {entry.trackCount} tracks
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
