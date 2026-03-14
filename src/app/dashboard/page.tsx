"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { Navbar } from "@/components/navbar";
import { MoodInput } from "@/components/mood-input";
import { MoodVisualization } from "@/components/mood-visualization";
import { PlaylistDisplay } from "@/components/playlist-display";
import { MoodHistory } from "@/components/mood-history";
import type { MoodAnalysis, GeneratedPlaylist, MoodHistoryEntry } from "@/types";

type Stage = "idle" | "analyzing" | "generating" | "done" | "error";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [stage, setStage] = useState<Stage>("idle");
  const [mood, setMood] = useState<MoodAnalysis | null>(null);
  const [playlist, setPlaylist] = useState<GeneratedPlaylist | null>(null);
  const [history, setHistory] = useState<MoodHistoryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch("/api/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch {
      /* history is optional */
    }
  }, []);

  useEffect(() => {
    if (session) fetchHistory();
  }, [session, fetchHistory]);

  async function handleGenerate(moodText: string) {
    setError(null);
    setPlaylist(null);

    try {
      setStage("analyzing");
      const analyzeRes = await fetch("/api/analyze-mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moodText }),
      });

      if (!analyzeRes.ok) {
        const data = await analyzeRes.json();
        throw new Error(data.error || "Failed to analyze mood");
      }

      const moodData: MoodAnalysis = await analyzeRes.json();
      setMood(moodData);

      setStage("generating");
      const playlistRes = await fetch("/api/generate-playlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: moodData, moodText }),
      });

      if (!playlistRes.ok) {
        const data = await playlistRes.json();
        throw new Error(data.error || "Failed to generate playlist");
      }

      const playlistData: GeneratedPlaylist = await playlistRes.json();
      setPlaylist(playlistData);
      setStage("done");
      fetchHistory();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStage("error");
    }
  }

  function handleReset() {
    setStage("idle");
    setMood(null);
    setPlaylist(null);
    setError(null);
  }

  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: Input + Visualization */}
          <div className="lg:col-span-2 space-y-6">
            <MoodInput
              onSubmit={handleGenerate}
              isLoading={stage === "analyzing" || stage === "generating"}
              stage={stage}
            />

            {error && (
              <div className="glass rounded-2xl p-4 border-red-500/20 bg-red-500/5">
                <p className="text-red-400 text-sm">{error}</p>
                <button
                  onClick={handleReset}
                  className="text-sm text-red-300 underline mt-2 hover:text-red-200"
                >
                  Try again
                </button>
              </div>
            )}

            {mood && <MoodVisualization mood={mood} />}

            {playlist && (
              <PlaylistDisplay playlist={playlist} onNewPlaylist={handleReset} />
            )}
          </div>

          {/* Right column: History */}
          <div className="lg:col-span-1">
            <MoodHistory entries={history} />
          </div>
        </div>
      </main>
    </div>
  );
}
