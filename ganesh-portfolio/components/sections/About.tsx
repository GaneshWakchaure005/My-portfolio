import React from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { DEVELOPER_INFO } from "@/lib/constants";

export function About() {
  const highlights = [
    {
      value: "1 Year",
      label: "Professional Experience",
    },
    {
      value: "10+ Projects",
      label: "Completed & Counting",
    },
    {
      value: "MERN Stack",
      label: "Primary Tech Stack",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full py-28 px-4 sm:px-10 lg:px-16 border-t border-slate-900 bg-[#020814] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs sm:text-sm tracking-widest uppercase mb-3">
            <span className="w-6 h-[2px] bg-amber-400" />
            <span>ARCHITECTURAL PROFILE</span>
          </div>

          <h2 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans text-white">
            About{" "}
            <span className="text-amber-400 bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">Ganesh Wakchaure</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">Turning ideas into reality.</p>
        </div>

        {/* Narrative Bio */}
        <div className="mb-14 px-4 sm:px-12 lg:px-20">
          <div className="flex flex-col gap-6 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
            <p>
              I am <span className="text-white font-medium">{DEVELOPER_INFO.name}</span>, a full stack software engineer and freelance developer working in {DEVELOPER_INFO.location}. My work spans the entire stack—from distributed backend queues and spatial indexing engines to highly polished, responsive frontends.
            </p>
            <p className="text-slate-400">
              Alongside core engineering, I actively take on <span className="text-amber-300 font-medium">freelance client projects and contract development</span>. Whether collaborating with startups on zero-to-one MVPs, building RESTful backend microservices, or engineering modern reactive web apps, I prioritize rapid delivery, architectural clarity, and production uptime.
            </p>
            <p className="text-slate-400">
              My engineering philosophy revolves around simplicity, modular decoupling, and verifiable performance. When I design a system, it is built to scale gracefully, withstand traffic spikes, and deliver exceptional developer and end-user experiences.
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={DEVELOPER_INFO.resumeUrl}
                download="Ganesh_Wakchaure_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                id="about-download-cv"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:scale-[1.02] active:scale-[0.98] border border-yellow-300/80 shadow-md shadow-amber-950/40"
              >
                <Download className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-medium text-sm transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-300 active:scale-[0.98]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-cyan-400" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 sm:px-12 lg:px-20">
          {highlights.map((item) => (
            <div
              key={item.value}
              className="rounded-2xl p-[1.5px] sm:p-[2px] bg-gradient-to-r from-pink-300 via-rose-400 via-yellow-200 via-sky-300 to-white transition-all duration-300 hover:shadow-[0_0_35px_rgba(244,114,182,0.3),0_0_30px_rgba(56,189,248,0.3)] hover:-translate-y-1 flex flex-col group overflow-hidden"
            >
              <div className="rounded-[14.5px] p-6 sm:p-7 bg-[#030917]/95 backdrop-blur-xl flex flex-col justify-between h-full w-full">
                <div className="space-y-1 mb-3">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono tracking-tight group-hover:text-amber-200 transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                    {item.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
