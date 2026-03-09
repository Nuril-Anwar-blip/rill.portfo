"use client"

import useIsomorphicLayoutEffect from "@/hooks/UseIsomorphicLayoutEffect"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { useRef, useState, useEffect } from "react"
import ThemeSwitcher from "./ThemeSwitcher"
import MagneticEffect from "../providers/MagneticEffect"
import NavMenuBtn from "./NavMenuBtn"
import NavMenuLine from "./NavMenuLine"
import NavMenuSocial from "./NavMenuSocial"

/**
 * Komponen NavMenu
 * Menampilkan menu navigasi dengan animasi menggunakan GSAP saat halaman dimuat.
 * Menggunakan useIsomorphicLayoutEffect untuk memastikan bahwa efek animasi hanya dijalankan di sisi klien, menghindari masalah dengan rendering server.
 * Ref digunakan untuk menargetkan elemen DOM yang akan dianimasikan.
 */

export default function NavMenu() {
  const [active, setActive] = useState<boolean>(false)
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const menuBgRef = useRef<HTMLDivElement | null>(null)

  const toggleHumberger = (status: boolean) => {
    setActive(status)
  }

  useEffect(() => {
    import("locomotive-scroll").then((locomotiveModule) => {
      const locomotiveScroll = new locomotiveModule.default()
      setScroll(locomotiveScroll)
    })
  }, [])

  useIsomorphicLayoutEffect(() => {
    gsap.context(() => {
      if (active) {
        gsap.to(menuRef.current, { x: 0, duration: 0.5, ease: "power3.inOut" })
        gsap.to(".nav-reounded", {
          scaleX: 0,
          duration: 0.5,
          ease: "power3.inOut",
        })
        gsap.to(menuBgRef.current, {
          opacity: 1,
          duration: 0.5,
          ease: "power3.inOut",
        })
      } else {
        gsap.to(menuRef.current, {
          x: "140%",
          duration: 0.5,
          ease: "power3.inOut",
        })
        gsap.to(".nav-rounded", {
          scaleX: 1,
          duration: 0.5,
          ease: "power3.inOut",
        })
        gsap.to(menuBgRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power3.inOut",
        })
      }
    }, menuRef)
  }, [active])

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setActive(false)
    }
  }

  const handleScroll = (id: string) => {
    scroll && scroll.scrollTo(id, { duration: 2 })
    setActive(false)
  }

  return (
    <>
      <div
        ref={menuBgRef}
        className={cn(
          "nav-menu-bg absolute left-0 top-0 h-screen w-full bg-gradient-to-r from-black/[.13] via-black/[.16] to-black/[.35] opacity-0",
          active ? "pointer-events-auto" : "pointer-events-none"
        )}
        onClick={() => setActive(false)}
        onKeyDown={() => handleKeyDown}
      ></div>
      <div
        ref={menuRef}
        className={cn(
          "nav-menu pointer-events-auto absolute right-o top-0 flex h-full w-full max-w-lg translate-x-[15px] flex-col justify-between bg-zinc-800 pb-12 pt-[clamp(3.5rem,10vh,5rem)] text-6xl text-white will-change-transform [-webkit-perspective:10000] dark:bg-zinc-200"
        )}
      >
        <div className="nav-rounded absolute left-0 top-[-10%] z-[-1] h-[120%] w-[80%] -translate-x-1/2 rounded-[100%_100%] bg-zinc-800 will-change-transform [-webkit-perspective:10000] dark:bg-zinc-200"></div>
        <div>
          <NavMenuLine title={"Navigation"} />
        </div>
        <div>
          <MagnetEffect>
            <NavMenuLink
              title={"Home"}
              active={active}
              duration={1}
              handleScroll={() => handleScroll("#hero")}
            />
          </MagnetEffect>
          <MagnetEffect>
            <NavMenuLink
              title={"About"}
              active={active}
              duration={1}
              handleScroll={() => handleScroll("#about")}
            />
          </MagnetEffect>
          <MagnetEffect>
            <NavMenuLink
              title={"Projects"}
              active={active}
              duration={1.2}
              handleScroll={() => handleScroll("#projects")}
            />
          </MagnetEffect>
          <MagnetEffect>
            <NavMenuLink
              title={"Contact"}
              active={active}
              duration={1.2}
              handleScroll={() => handleScroll("#contact")}
            />
          </MagnetEffect>
        </div>
        <div>
          <NavMenuLine title={"Links"} />
          <div className="flex gap-x-2 px-[clamp(1.25rem,3vw,2.5rem)] text-base">
            <MagneticEffect>
              <NavMenuSocial
                title={"GitHub"}
                active={active}
                classes="pr-6"
                duration={1}
                link="https://github.com/nurill"
              />
            </MagneticEffect>
            <MagneticEffect>
              <NavMenuSocial
                title={"LinkedIn"}
                active={active}
                classes="pr-6"
                duration={1.2}
                link="https://linkedin.com/in/nurill"
              />
            </MagneticEffect>
            <MagneticEffect>
              <NavMenuSocial
                title={"Instagram"}
                active={active}
                classes="pr-6"
                duration={1.4}
                link="https://instagram.com/nurill"
              />
            </MagneticEffect>
            <MagneticEffect>
              <NavMenuSocial
                title={"TikTok"}
                active={active}
                classes="pr-6"
                duration={1.6}
                link="https://tiktok.com/@nurill"
              />
            </MagneticEffect>
            <MagneticEffect>
              <NavMenuSocial
                title={"Email"}
                active={active}
                classes="pr-6"
                duration={1.8}
                link="mailto:nurill@example.com"
              />
            </MagneticEffect>
          </div>
        </div>
      </div>
      <NavMenuBtn active={active} toggleHamburger={toggleHamburger} />
    </>
  )
}