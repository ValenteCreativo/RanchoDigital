"use client";

import { motion } from "framer-motion";
import { EnvironmentalData } from "@/lib/data";
import { getActivityColor, getActivityBg } from "@/lib/utils";

interface EnvironmentalPanelProps {
  data: EnvironmentalData;
}

export default function EnvironmentalPanel({ data }: EnvironmentalPanelProps) {
  const metrics = [
    { label: "Temperature", value: `${data.temperature}°C`, icon: "◌", color: "text-sand" },
    { label: "Humidity", value: `${data.humidity}%`, icon: "◌", color: "text-atmo-blue" },
    { label: "Rainfall", value: `${data.rainfall}mm`, icon: "◌", color: "text-atmo-blue" },
    { label: "Air Quality", value: `${data.airQuality}/100`, icon: "◌", color: "text-forest" },
    { label: "Soil Moisture", value: `${data.soilMoisture}%`, icon: "◌", color: "text-leather" },
    { label: "Canopy Cover", value: `${data.canopyCover}%`, icon: "◌", color: "text-forest" },
  ];

  return (
    <div className="p-6 rounded border border-sand/10 bg-bg-mid">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-serif text-xl text-bone mb-1">Environmental Data</h3>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-forest pulse-glow" />
            <span className="text-[9px] uppercase tracking-widest text-sand/40">
              Live · Updated {data.lastUpdated}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div
            className={`text-sm font-medium ${getActivityColor(data.birdActivity)} ${getActivityBg(data.birdActivity)} px-2 py-1 rounded-sm`}
          >
            {data.birdActivity} Bird Activity
          </div>
          <div className="text-[10px] text-sand/40 mt-1">{data.birdCount} species detected</div>
        </div>
      </div>

      {/* Weekly trend */}
      <div className="mb-6 p-3 rounded bg-bg-dark/50 border border-sand/5">
        <div className="flex items-center gap-2">
          <span
            className={`text-lg ${
              data.weeklyTrend === "up"
                ? "text-forest"
                : data.weeklyTrend === "down"
                ? "text-red-400"
                : "text-sand/40"
            }`}
          >
            {data.weeklyTrend === "up" ? "↑" : data.weeklyTrend === "down" ? "↓" : "→"}
          </span>
          <span className="text-sm text-sand/60">
            Bird activity{" "}
            {data.weeklyTrend === "up"
              ? `increased ${data.weeklyChange}%`
              : data.weeklyTrend === "down"
              ? `decreased ${data.weeklyChange}%`
              : "stable"}{" "}
            this week
          </span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-3 rounded bg-bg-dark/50 border border-sand/5"
          >
            <div className="text-[9px] uppercase tracking-widest text-sand/30 mb-1">
              {metric.label}
            </div>
            <div className={`text-xl font-light ${metric.color}`}>{metric.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Progress bars */}
      <div className="mt-6 space-y-3">
        {[
          { label: "Ecosystem Health", value: data.airQuality, color: "bg-forest" },
          { label: "Canopy Integrity", value: data.canopyCover, color: "bg-forest/70" },
          { label: "Soil Vitality", value: data.soilMoisture, color: "bg-leather" },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between mb-1">
              <span className="text-[10px] uppercase tracking-widest text-sand/30">
                {bar.label}
              </span>
              <span className="text-[10px] text-sand/50">{bar.value}%</span>
            </div>
            <div className="h-1 bg-sand/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${bar.value}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full ${bar.color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
