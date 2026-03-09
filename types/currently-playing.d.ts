export type SpotifyCurrentlyPlaying = {
  context: SpotifyContext
  timestamp: number
  progress_ms: number
  is_playing: boolean
  item: SpotifyItem
  currently_playing_type: string
  actions: SpotifyActions
}

export type SpotifyActions = {
  disallows: SpotifyDisallows
}

export type SpotifyDisallows = {
  resuming: boolean
}

export type SpotifyContext = {
  type: string
  href: string
  external_urls: SpotifyExternalUrls
  uri: string
}

export type SpotifyExternalUrls = {
  spotify: string
}

export type SpotifyItem = {
  album: SpotifyAlbum
  artists: SpotifyArtist[]
  available_markets: string[]
  disc_number: number
  duration_ms: number
  explicit: boolean
  external_ids: SpotifyExternalIDS
  external_urls: SpotifyExternalUrls
  href: string
  id: string
  name: string
  popularity: number
  preview_url: null
  track_number: number
  type: string
  uri: string
  is_local: boolean
}

export type SpotifyAlbum = {
  album_type: string
  total_tracks: number
  available_markets: string[]
  external_urls: SpotifyExternalUrls
  href: string
  id: string
  images: SpotifyImage[]
  name: string
  release_date: Date
  release_date_precision: string
  type: string
  uri: string
  artists: SpotifyArtist[]
}

export type SpotifyArtist = {
  external_urls: SpotifyExternalUrls
  href: string
  id: string
  name: string
  type: string
  uri: string
}

export type SpotifyImage = {
  url: string
  height: number
  width: number
}

export type SpotifyExternalIDS = {
  isrc: string
}
