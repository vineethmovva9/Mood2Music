import "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    userId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
    userId?: string;
  }
}

export interface MoodAnalysis {
  mood_label: string;
  mood_description: string;
  color: string;
  valence: number;
  energy: number;
  danceability: number;
  acousticness: number;
  instrumentalness: number;
  tempo: number;
  seed_genres: string[];
  search_queries: string[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string; id: string }[];
  album: {
    name: string;
    images: { url: string; width: number; height: number }[];
  };
  preview_url: string | null;
  external_urls: { spotify: string };
  duration_ms: number;
  uri: string;
}

export interface GeneratedPlaylist {
  id: string;
  name: string;
  url: string;
  tracks: SpotifyTrack[];
  mood: MoodAnalysis;
}

export interface MoodHistoryEntry {
  id: string;
  moodText: string;
  moodLabel: string;
  moodColor: string;
  valence: number;
  energy: number;
  danceability: number;
  playlistUrl: string | null;
  playlistName: string | null;
  trackCount: number;
  createdAt: string;
}
