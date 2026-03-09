export type NowPlaying = {
  name: string
  artists: NowArtist[]
  href: string
  albumArt: NowAlbumArt
  currentlyPlaying: boolean
}

export type NowAlbumArt = {
  height: number
  url: string
  width: number
}

export type NowArtist = {
  name: string
  url: string
}
