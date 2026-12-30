"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Code2, Cpu, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20 sm:pt-28"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[24rem] w-[24rem] rounded-full bg-violet-600/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left copy column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: HERO_EASE }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-3.5 py-1.5 text-xs font-medium text-blue-200"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>
            <span>{SITE_CONFIG.heroBadge}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: HERO_EASE }}
            className="font-mono text-xs font-medium tracking-[0.22em] text-slate-400 uppercase sm:text-sm"
          >
            {SITE_CONFIG.heroGreeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: HERO_EASE }}
            className="mt-3 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            {SITE_CONFIG.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: HERO_EASE }}
            className="mt-4 text-xl font-medium tracking-tight text-slate-200 sm:text-2xl"
          >
            <span className="gradient-text">{SITE_CONFIG.headline}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: HERO_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {SITE_CONFIG.heroSupporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: HERO_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-[0_8px_30px_-10px_rgba(96,165,250,0.55)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-100 transition-all duration-200 hover:border-white/[0.28] hover:bg-white/[0.07] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80"
            >
              <span>Let&apos;s Connect</span>
              <ArrowDownRight
                className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-slate-100"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:text-sm"
          >
            <span>Web Development</span>
            <span className="h-1 w-1 rounded-full bg-slate-700" aria-hidden="true" />
            <span>Artificial Intelligence &amp; ML</span>
            <span className="h-1 w-1 rounded-full bg-slate-700" aria-hidden="true" />
            <span>Problem Solving</span>
          </motion.div>
        </div>

        {/* Right abstract developer visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: HERO_EASE }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          aria-hidden="true"
        >
          {/* Ambient backplate halo */}
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-500/12 via-transparent to-violet-500/12 blur-2xl" />

          <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
            {/* Subtle top highlight line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                profile.ts
              </span>
            </div>

            {/* Clean abstract code representation */}
            <div className="mt-5 space-y-2.5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
              <p className="text-slate-500">
                <span className="text-violet-300">const</span>{" "}
                <span className="text-slate-100">developer</span> = {"{"}
              </p>
              <p className="pl-4">
                <span className="text-slate-400">name:</span>{" "}
                <span className="text-blue-300">&quot;Yash Jagani&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-slate-400">education:</span>{" "}
                <span className="text-blue-300">&quot;B.Tech CSE · IIITV&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-slate-400">focus:</span> [
              </p>
              <p className="pl-8 text-emerald-300/85">
                &quot;Web Development&quot;,
              </p>
              <p className="pl-8 text-emerald-300/85">
                &quot;AI &amp; Machine Learning&quot;,
              </p>
              <p className="pl-8 text-emerald-300/85">
                &quot;Problem Solving&quot;,
              </p>
              <p className="pl-4 text-slate-500">],</p>
              <p className="pl-4">
                <span className="text-slate-400">approach:</span>{" "}
                <span className="text-blue-300">&quot;Learn by building&quot;</span>,
              </p>
              <p className="text-slate-500">{"};"}</p>
            </div>

            {/* Bottom pill row */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-white/[0.07] pt-5">
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-3 text-center">
                <Code2 className="h-4 w-4 text-blue-300" />
                <span className="font-mono text-[10.5px] text-slate-400">
                  Web Dev
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-3 text-center">
                <Sparkles className="h-4 w-4 text-violet-300" />
                <span className="font-mono text-[10.5px] text-slate-400">
                  AI / ML
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-3 text-center">
                <Cpu className="h-4 w-4 text-sky-300" />
                <span className="font-mono text-[10.5px] text-slate-400">
                  CS Core
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
