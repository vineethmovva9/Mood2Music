"use client";

import { motion } from "framer-motion";
import type { MoodAnalysis } from "@/types";

interface Props {
  mood: MoodAnalysis;
}

function FeatureBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-[var(--muted-foreground)]">{label}</span>
        <span className="text-white/70 font-mono">
          {(value * 100).toFixed(0)}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #8B5CF6, #3B82F6)" }}
          initial={{ width: 0 }}
          animate={{ width: `${value * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function MoodVisualization({ mood }: Props) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mood color glow */}
      <div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-30"
        style={{ background: mood.color }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: mood.color }}
              />
              <h3 className="font-semibold text-white text-lg">
                {mood.mood_label}
              </h3>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] italic">
              {mood.mood_description}
            </p>
          </div>
          <div className="text-xs text-[var(--muted-foreground)] text-right">
            <span className="font-mono">{mood.tempo}</span> BPM
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          <FeatureBar label="Valence (Happiness)" value={mood.valence} />
          <FeatureBar label="Energy" value={mood.energy} />
          <FeatureBar label="Danceability" value={mood.danceability} />
          <FeatureBar label="Acousticness" value={mood.acousticness} />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {mood.seed_genres.map((genre) => (
            <span
              key={genre}
              className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-[var(--muted-foreground)] border border-[var(--border)]"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
