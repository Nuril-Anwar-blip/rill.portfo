/**
 * Hook UseIsomorphicLayoutEffect
 * Memilih antara useLayoutEffect (di Client) atau useEffect (di Server) secara otomatis 
 * untuk menghindari peringatan hydration mismatch.
 */
import { useLayoutEffect, useEffect } from "react";
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
export default useIsomorphicLayoutEffect;