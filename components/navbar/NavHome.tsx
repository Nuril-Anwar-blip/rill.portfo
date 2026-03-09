"use client"

import useIsomorphicLayoutEffect from "@/hooks/UseIsomorphicLayoutEffect"
import gsap from "gsap"
import { Code2 } from "lucide-react"
import { useRef } from "react"
import Link from "next/link"

/**
 * Komponen NavHome
 * Menampilkan navigasi utama dengan animasi menggunakan GSAP saat halaman dimuat.
 * Menggunakan useIsomorphicLayoutEffect untuk memastikan bahwa efek animasi hanya dijalankan di sisi klien, menghindari masalah dengan rendering server.
 * Ref digunakan untuk menargetkan elemen DOM yang akan dianimasikan.
 * GSAP digunakan untuk membuat animasi masuk dari kiri dengan efek fade-in pada elemen yang ditargetkan.
 * Komponen ini juga menyertakan ikon dan teks yang mengarah ke halaman utama ("/") menggunakan Link dari Next.js.
 */

export default function NavHome() {
  const el = useRef<HTMLDivElement | null>(null)

  // Efek animasi masuk menggunakan GSAP saat komponen dimuat
  useIsomorphicLayoutEffect(() => {
    gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 })
      // Menggerakan elemen dari kiri dengan efek fade-in
      tl.to(el.current, { x: 0, duration: 2, ease: "power4.inOut" }, 0)
    }, el)
  }, [])

  return (
    <div
      ref={el}
      className="pointer-events-auto absolute left-[2.5%] top-5 translate-x-[calc(-15rem-2.5vw)] md:top-4"
    >
      <div className="overflow-hidden pb-1">
        <Link href="/" className="group inline-flex items-center gap-x-2">
          <Code2 className="h-6 w-6 transition-transform duration-300 ease-in-out group-hover:rotate-[20deg]" />
          <p className="text-md font-semibold uppercase">Programming with Nuril</p>
        </Link>
      </div>
    </div>
  )
}