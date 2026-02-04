import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Fungsi Utilitas `cn` (Class Name)
 * 
 * Fungsi ini menggabungkan:
 * 1. `clsx`: Untuk mengelola logika kondisional class (misal: `isActive && 'bg-blue-500'`).
 * 2. `tailwind-merge`: Untuk mengatasi konflik class Tailwind secara cerdas (misal: `p-4` vs `p-2` akan diambil yang terakhir).
 * 
 * Sangat berguna saat membuat komponen yang reusable (bisa menerima props className tambahan).
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
