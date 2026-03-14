"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Play, Pause, RotateCcw } from "lucide-react";
import type { GeneratedPlaylist, SpotifyTrack } from "@/types";

function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function TrackRow({
  track,
  index,
  isPlaying,
  onTogglePlay,
}: {
  track: SpotifyTrack;
  index: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
}) {
  const albumArt = track.album.images[track.album.images.length - 1]?.url;

  return (
    <motion.div
      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <div className="relative flex-shrink-0">
        {albumArt ? (
          <Image
            src={albumArt}
            alt=""
            width={44}
            height={44}
            className="rounded-lg"
          />
        ) : (
          <div className="w-11 h-11 rounded-lg bg-white/5" />
        )}
        {track.preview_url && (
          <button
            onClick={onTogglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white fill-white" />
            ) : (
              <Play className="w-4 h-4 text-white fill-white" />
            )}
          </button>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{track.name}</p>
        <p className="text-xs text-[var(--muted-foreground)] truncate">
          {track.artists.map((a) => a.name).join(", ")}
        </p>
      </div>

      <span className="text-xs text-[var(--muted-foreground)] tabular-nums flex-shrink-0">
        {formatDuration(track.duration_ms)}
      </span>

      <a
        href={track.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--muted-foreground)] hover:text-spotify-green transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
      >
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </motion.div>
  );
}

export function PlaylistDisplay({
  playlist,
  onNewPlaylist,
}: {
  playlist: GeneratedPlaylist;
  onNewPlaylist: () => void;
}) {
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  function togglePlay(track: SpotifyTrack) {
    if (playingTrackId === track.id) {
      audio?.pause();
      setPlayingTrackId(null);
      setAudio(null);
      return;
    }

    audio?.pause();

    if (track.preview_url) {
      const newAudio = new Audio(track.preview_url);
      newAudio.volume = 0.5;
      newAudio.play();
      newAudio.onended = () => {
        setPlayingTrackId(null);
        setAudio(null);
      };
      setPlayingTrackId(track.id);
      setAudio(newAudio);
    }
  }

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-white text-lg">{playlist.name}</h3>
          <p className="text-sm text-[var(--muted-foreground)]">
            {playlist.tracks.length} tracks
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onNewPlaylist}
            className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New
          </button>
          <a
            href={playlist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-spotify-green text-black text-sm font-medium rounded-xl hover:brightness-110 transition-all"
          >
            Open in Spotify
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="space-y-0.5 max-h-[480px] overflow-y-auto pr-1">
        {playlist.tracks.map((track, i) => (
          <TrackRow
            key={track.id}
            track={track}
            index={i}
            isPlaying={playingTrackId === track.id}
            onTogglePlay={() => togglePlay(track)}
          />
        ))}
      </div>
    </motion.div>
  );
}
