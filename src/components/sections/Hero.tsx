"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import TopoLines from "@/components/ui/TopoLines";
import DustParticles from "@/components/ui/DustParticles";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-dark">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-forest/20 via-bg-dark to-bg-dark" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-dark" />

      {/* Topographic lines */}
      <TopoLines className="opacity-100 topo-animate" />

      {/* Dust particles */}
      <DustParticles count={25} />

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-forest/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-copper/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-copper/40 breathe" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
            Onchain Patronage Infrastructure
          </span>
          <div className="h-px w-12 bg-copper/40 breathe" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-bone leading-[1.05] mb-6"
        >
          Own a living piece
          <br />
          <em className="text-sand/70 not-italic">of the frontier.</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.6}
          className="text-sand/50 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Support ecosystems. Receive living records.
          <br />
          Become a steward of the territory.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.8}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/#territories"
            className="group px-8 py-4 bg-copper text-bg-dark text-xs uppercase tracking-widest font-medium hover:bg-muted-orange transition-all duration-300 rounded-sm flex items-center gap-2"
          >
            Become a Steward
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link
            href="/#how-it-works"
            className="px-8 py-4 border border-sand/20 text-sand/60 text-xs uppercase tracking-widest hover:border-sand/40 hover:text-sand transition-all duration-300 rounded-sm"
          >
            How It Works
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.0}
          className="mt-20 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { value: "131", label: "Active Stewards" },
            { value: "3", label: "Territories" },
            { value: "25", label: "Sensors Online" },
            { value: "953", label: "Species Monitored" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl text-sand mb-1">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-sand/40">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-sand/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-sand/30 to-transparent"
        />
      </motion.div>

      {/* Environmental card — floating */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <div className="w-56 p-4 rounded border border-sand/10 bg-bg-mid/80 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-forest pulse-glow" />
            <span className="text-[9px] uppercase tracking-widest text-sand/40">
              Live · Oaxaca
            </span>
          </div>
          <div className="space-y-2">
            {[
              { label: "Bird Activity", value: "Very High", color: "text-muted-orange" },
              { label: "Temperature", value: "18°C", color: "text-sand" },
              { label: "Humidity", value: "84%", color: "text-atmo-blue" },
              { label: "Air Quality", value: "97/100", color: "text-forest" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center">
                <span className="text-[10px] text-sand/40">{item.label}</span>
                <span className={`text-[10px] font-medium ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-sand/10">
            <div className="text-[9px] text-sand/30">Updated 2 min ago</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
