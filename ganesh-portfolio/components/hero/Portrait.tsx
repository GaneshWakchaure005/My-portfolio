import { Terminal, GitBranch } from "lucide-react";

export function Portrait() {
  return (
    <div
      className="relative flex items-center justify-center w-full select-none py-2"
    >
      <div className="hero-portrait-card relative w-full max-w-[440px] sm:max-w-[480px] flex flex-col items-center justify-end">
        <div className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-indigo-600/20 blur-2xl opacity-50 pointer-events-none -z-10" />

        {/* Image Box with Bottom Cutout Engagement */}
        <div className="relative w-full overflow-hidden rounded-2xl border border-cyan-500/10 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group">
          {/* The LCP image uses pre-sized WebP files so a cold request needs no image transformation. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ganesh-portrait-800.webp"
            srcSet="/images/ganesh-portrait-400.webp 400w, /images/ganesh-portrait-800.webp 800w, /images/ganesh-portrait-1200.webp 1200w"
            sizes="(max-width: 479px) calc(100vw - 40px), (max-width: 639px) 440px, (max-width: 1023px) 480px, (max-width: 1279px) 35vw, 460px"
            fetchPriority="high"
            decoding="async"
            alt="Ganesh Wakchaure, full stack developer"
            width={800}
            height={731}
            className="w-full h-auto object-cover select-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          <div className="hero-portrait-light absolute inset-0 pointer-events-none" aria-hidden="true" />

          {/* Bottom gradient mask: Blends sharp horizontal cutoff into background seamlessly */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020814] via-[#020814]/85 to-transparent pointer-events-none z-10" />

          {/* Subtle bottom edge accent line to transition with the terminal bar */}
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent pointer-events-none z-10" />
        </div>

        {/* Command Line Terminal UI Docked at the Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 sm:bottom-3 inset-x-2 sm:inset-x-4 z-20 rounded-xl bg-[#030712]/92 backdrop-blur-md border border-cyan-500/30 hover:border-cyan-400/60 shadow-[0_12px_36px_rgba(0,0,0,0.85),0_0_24px_rgba(6,182,212,0.18)] transition-all duration-300 group/term"
        >
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-3 sm:px-3.5 py-1.5 sm:py-2 border-b border-slate-800/80 bg-slate-900/60 rounded-t-xl">
            {/* macOS-style Window Control Dots */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 group-hover/term:bg-rose-500 transition-colors" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 group-hover/term:bg-amber-500 transition-colors" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 group-hover/term:bg-emerald-500 transition-colors" />
            </div>

            {/* Terminal Tab / Path Info */}
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-slate-400">
              <Terminal className="w-3 h-3 text-cyan-400" />
              <span className="text-slate-300">portfolio</span>
              <span className="text-slate-600">/</span>
              <div className="flex items-center gap-1 text-cyan-400/90 font-medium">
                <GitBranch className="w-2.5 h-2.5" />
                <span>main</span>
              </div>
            </div>

            {/* Right Status Indicator */}
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 hidden xs:inline">live</span>
            </div>
          </div>

          {/* Terminal Command Content */}
          <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 font-mono flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
            <span className="text-emerald-400 font-bold select-none text-xs sm:text-sm">❯</span>
            <div className="flex items-center flex-nowrap whitespace-nowrap text-[11px] sm:text-xs md:text-[12.5px] tracking-tight">
              <span className="text-emerald-400 font-semibold">git</span>
              <span className="text-cyan-300 mx-1">commit</span>
              <span className="text-slate-400 mr-1">-m</span>
              <span className="text-amber-300 font-medium">
                &quot;Learn -&gt; Build -&gt; Grow -&gt; Repeat&quot;
              </span>
              <span className="inline-block w-1.5 sm:w-2 h-3.5 bg-cyan-400 ml-1.5 animate-pulse align-middle" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
