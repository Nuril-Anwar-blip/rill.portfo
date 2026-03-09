export type RecentlyPlayed = {
  href: string;
  limit: number;
  next: string;
  cursors: SpotifyRecCursors;
  items: SpotifyRecItem[];
}

export type SpotifyRecCursors = {
  after: string;
  before: string;
}

export type SpotifyRecItem = {
  track: SpotifyRecTrack;
  played_at: Date;
  context: SpotifyRecContext;
}

export type SpotifyRecContext = {
  type: string;
  href: string;
  external_urls: SpotifyRecExternalUrls;
  uri: string;
}

export type SpotifyRecExternalUrls = {
  spotify: string;
}

export type SpotifyRecTrack = {
  album: SpotifyRecAlbum;
  artists: SpotifyRecArtist[];
  available_markets: string[];
  disc_number: number;
  duration_ms: number;
  explicit: boolean;
  external_ids: SpotifyRecExternalIDS;
  external_urls: SpotifyRecExternalUrls;
  href: string;
  id: string;
  name: string;
  popularity: number;
  preview_url: string;
  track_number: number;
  type: string;
  uri: string;
  is_local: boolean;
}

export type SpotifyRecAlbum = {
  album_type: string;
  total_tracks: number;
  available_markets: string[];
  external_urls: SpotifyRecExternalUrls;
  href: string;
  id: string;
  images: SpotifyRecImage[];
  name: string;
  release_date: Date;
  release_date_precision: string;
  type: string;
  uri: string;
  artists: SpotifyRecArtist[];
}

export type SpotifyRecArtist = {
  external_urls: SpotifyRecExternalUrls;
  href: string;
  id: string;
  name: string;
  type: string;
  uri: string;
}

export type SpotifyRecImage = {
  url: string;
  height: number;
  width: number;
}

export type SpotifyRecExternalIDS = {
  isrc: string;
}
