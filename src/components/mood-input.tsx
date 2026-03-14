"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";

const PLACEHOLDERS = [
  "rainy day with a cup of coffee and a good book...",
  "driving at midnight on an empty highway...",
  "that bittersweet feeling after a great concert ends...",
  "main character walking in slow motion...",
  "cozy sunday morning, nowhere to be...",
  "coding at 2am, completely in the zone...",
  "first warm day of spring, windows down...",
];

interface MoodInputProps {
  onSubmit: (mood: string) => void;
  isLoading: boolean;
  stage: string;
}

export function MoodInput({ onSubmit, isLoading, stage }: MoodInputProps) {
  const [text, setText] = useState("");
  const [placeholderIdx] = useState(
    () => Math.floor(Math.random() * PLACEHOLDERS.length)
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text.trim());
    }
  }

  const stageText =
    stage === "analyzing"
      ? "Analyzing your mood..."
      : stage === "generating"
        ? "Crafting your playlist..."
        : null;

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <label
        htmlFor="mood-input"
        className="block text-lg font-semibold text-white mb-1"
      >
        How are you feeling?
      </label>
      <p className="text-sm text-[var(--muted-foreground)] mb-4">
        Describe your mood, vibe, or moment. Be as creative as you want.
      </p>

      <textarea
        id="mood-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={PLACEHOLDERS[placeholderIdx]}
        maxLength={500}
        rows={3}
        disabled={isLoading}
        className="w-full bg-white/5 border border-[var(--border)] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 resize-none transition-all disabled:opacity-50"
      />

      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-[var(--muted-foreground)]">
          {text.length}/500
        </span>

        <motion.button
          type="submit"
          disabled={!text.trim() || isLoading}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-brand-600 to-blue-600 text-white font-medium rounded-xl hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          whileHover={{ scale: text.trim() && !isLoading ? 1.02 : 1 }}
          whileTap={{ scale: text.trim() && !isLoading ? 0.98 : 1 }}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {stageText}
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Playlist
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-brand-500 to-blue-500 rounded-full"
              initial={{ width: "0%" }}
              animate={{
                width: stage === "analyzing" ? "45%" : "85%",
              }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
