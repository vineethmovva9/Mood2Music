import { SpotifyTrack } from "@/types";

const SPOTIFY_API = "https://api.spotify.com/v1";

async function spotifyFetch(endpoint: string, accessToken: string, options?: RequestInit) {
  const res = await fetch(`${SPOTIFY_API}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(`Spotify API error ${res.status}: ${JSON.stringify(error)}`);
  }

  return res.json();
}

function mapTrack(track: Record<string, unknown>): SpotifyTrack {
  return {
    id: track.id as string,
    name: track.name as string,
    artists: (track.artists as Record<string, unknown>[]).map((a) => ({
      name: a.name as string,
      id: a.id as string,
    })),
    album: {
      name: (track.album as Record<string, unknown>).name as string,
      images: (track.album as Record<string, unknown>).images as SpotifyTrack["album"]["images"],
    },
    preview_url: track.preview_url as string | null,
    external_urls: track.external_urls as { spotify: string },
    duration_ms: track.duration_ms as number,
    uri: track.uri as string,
  };
}

export async function searchTracksByMood(
  accessToken: string,
  searchQueries: string[]
): Promise<SpotifyTrack[]> {
  const allTracks: SpotifyTrack[] = [];
  const seen = new Set<string>();

  for (const query of searchQueries.slice(0, 5)) {
    try {
      const params = new URLSearchParams({
        q: query,
        type: "track",
        limit: "8",
      });

      const data = await spotifyFetch(`/search?${params}`, accessToken);

      for (const track of data.tracks.items) {
        if (!seen.has(track.id)) {
          seen.add(track.id);
          allTracks.push(mapTrack(track));
        }
      }
    } catch (err) {
      console.warn(`Search query failed: "${query}"`, err);
    }
  }

  return allTracks.slice(0, 20);
}

export async function getCurrentUser(accessToken: string) {
  return spotifyFetch("/me", accessToken);
}

export async function createPlaylist(
  accessToken: string,
  userId: string,
  name: string,
  description: string
): Promise<{ id: string; external_urls: { spotify: string } }> {
  return spotifyFetch(`/users/${userId}/playlists`, accessToken, {
    method: "POST",
    body: JSON.stringify({
      name,
      description,
      public: true,
    }),
  });
}

export async function addTracksToPlaylist(
  accessToken: string,
  playlistId: string,
  uris: string[]
): Promise<void> {
  await spotifyFetch(`/playlists/${playlistId}/tracks`, accessToken, {
    method: "POST",
    body: JSON.stringify({ uris }),
  });
}
