import { NowPlaying } from "@/types/nowplaying"
import useSWR from "swr"

/**
 * Hook custom untuk mengambil data Spotify saat ini yang sedang diputar atau terakhir diputar.
 * Menggunakan SWR untuk pengambilan data dengan caching dan revalidasi otomatis.
 * @return Object yang berisi data Spotify, status loading, dan error jika terjadi kesalahan saat pengambilan data.
 * Data yang dikembalikan mencakup nama lagu, artis, tautan ke Spotify, gambar album, dan status apakah lagu sedang diputar atau tidak.
 * Jika terjadi kesalahan saat pengambilan data, error akan berisi informasi tentang kesalahan tersebut.
 * Jika data berhasil diambil, data akan berisi informasi tentang lagu yang sedang diputar atau terakhir diputar, termasuk nama lagu, artis, tautan ke Spotify, gambar album, dan status apakah lagu sedang diputar atau tidak.
 */

export function useGetDataSpotify() {
  // Fungsi fetcher untuk mengambil data dari API Spotify
  const fetcher = (url: string) =>
    fetch(url).then(async (res) => {
      if (res.ok) return res.json()
      else return Promise.reject(await res.json())
    })

  // Menggunakan SWR untuk mengambil data Spotify dengan refresh interval 3000ms (3 detik) di lingkungan produksi
  const { data, error, isLoading } = useSWR<NowPlaying>(
    "/api/spotify",
    fetcher,
    process.env.NODE_ENV === "production" ? { refreshInterval: 3000 } : {}
  )

  return {
    data,
    isLoading,
    error,
  }
}