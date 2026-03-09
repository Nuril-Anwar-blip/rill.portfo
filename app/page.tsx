"use client";
import { FullPageWrapper, FullPageProvider } from "@alvalens/react-fullpage-snap";
import Sidebar from "@/components/sidebar/Sidebar";

export default function Home() {
  return (
    <FullPageProvider>
      <Sidebar />
      <FullPageWrapper>

        {/* Section 0 — Home */}
        <div className="flex h-screen w-full items-center justify-center bg-zinc-900">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 block">
              Section 0
            </span>
            <h1 className="text-6xl font-bold text-white">Home</h1>
            <p className="mt-4 text-zinc-400">
              Scroll down atau klik icon sidebar untuk berpindah section
            </p>
          </div>
        </div>

        {/* Section 1 — About */}
        <div className="flex h-screen w-full items-center justify-center bg-zinc-800">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 block">
              Section 1
            </span>
            <h1 className="text-6xl font-bold text-white">About</h1>
            <p className="mt-4 text-zinc-400">
              Icon About di sidebar seharusnya bergaris bawah sekarang
            </p>
          </div>
        </div>

        {/* Section 2 — Projects */}
        <div className="flex h-screen w-full items-center justify-center bg-zinc-700">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 block">
              Section 2
            </span>
            <h1 className="text-6xl font-bold text-white">Projects</h1>
            <p className="mt-4 text-zinc-400">
              Icon Projects di sidebar seharusnya bergaris bawah sekarang
            </p>
          </div>
        </div>

        {/* Section 3 — Contact */}
        <div className="flex h-screen w-full items-center justify-center bg-zinc-600">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4 block">
              Section 3
            </span>
            <h1 className="text-6xl font-bold text-white">Contact</h1>
            <p className="mt-4 text-zinc-400">
              Icon Contact di sidebar seharusnya bergaris bawah sekarang
            </p>
          </div>
        </div>

      </FullPageWrapper>
    </FullPageProvider>
  );
}