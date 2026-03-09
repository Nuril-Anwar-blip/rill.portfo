import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Fungsi utility untuk menggabungkan className dengan Tailwind CSS
 * Menggunakan clsx untuk menggabungkan className dan twMerge untuk menghapus duplikasi class Tailwind.
 * @param inputs - Array className yang ingin digabungkan
 * @returns String className yang sudah digabungkan dan dioptimalkan
 */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}