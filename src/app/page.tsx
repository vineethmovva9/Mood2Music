"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Music, Brain, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.push("/dashboard");
  }, [session, router]);

  if (status === "loading" || session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Floating orb */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #8B5CF6 0%, #3B82F6 50%, #06B6D4 100%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-brand-300 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Music Discovery
        </motion.div>

        <h1 className="text-6xl sm:text-7xl font-bold tracking-tight mb-6">
          <span className="text-white">Your Mood.</span>
          <br />
          <span className="bg-gradient-to-r from-brand-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Your Music.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[var(--muted-foreground)] max-w-xl mx-auto mb-10 text-balance">
          Describe how you feel and let AI craft the perfect Spotify playlist.
          From &ldquo;rainy day coding vibes&rdquo; to &ldquo;main character
          energy&rdquo; &mdash; we get it.
        </p>

        <motion.button
          onClick={() => signIn("spotify", { callbackUrl: "/dashboard" })}
          className="inline-flex items-center gap-3 px-8 py-4 bg-spotify-green text-black font-semibold rounded-full text-lg hover:brightness-110 transition-all hover:scale-105 active:scale-95"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          Connect with Spotify
        </motion.button>
      </motion.div>

      {/* Feature cards */}
      <motion.div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 mt-24 max-w-3xl w-full px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {[
          {
            icon: Brain,
            title: "NLP Mood Analysis",
            desc: "GPT-4o understands nuanced emotions from natural language",
          },
          {
            icon: Music,
            title: "Audio Feature Mapping",
            desc: "Maps emotions to valence, energy, danceability & more",
          },
          {
            icon: Zap,
            title: "Instant Playlists",
            desc: "20 tracks saved directly to your Spotify account",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-colors"
          >
            <feature.icon className="w-8 h-8 text-brand-400 mb-3" />
            <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              {feature.desc}
            </p>
          </div>
        ))}
      </motion.div>
    </main>
  );
}
