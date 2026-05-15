"use client";

import { motion } from "framer-motion";

interface SensorPulseProps {
  x: number;
  y: number;
  label: string;
  status?: "active" | "monitoring" | "critical";
  onClick?: () => void;
}

const statusColors = {
  active: "#2D4A2D",
  monitoring: "#4A6B8A",
  critical: "#C4703A",
};

const pulseColors = {
  active: "rgba(45, 74, 45, 0.4)",
  monitoring: "rgba(74, 107, 138, 0.4)",
  critical: "rgba(196, 112, 58, 0.4)",
};

export default function SensorPulse({
  x,
  y,
  label,
  status = "active",
  onClick,
}: SensorPulseProps) {
  return (
    <motion.g
      style={{ cursor: "pointer" }}
      onClick={onClick}
      whileHover={{ scale: 1.2 }}
    >
      {/* Outer pulse ring */}
      <motion.circle
        cx={x}
        cy={y}
        r={12}
        fill="none"
        stroke={pulseColors[status]}
        strokeWidth={1}
        animate={{ r: [12, 20], opacity: [0.6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />
      {/* Middle ring */}
      <motion.circle
        cx={x}
        cy={y}
        r={8}
        fill="none"
        stroke={statusColors[status]}
        strokeWidth={1}
        opacity={0.5}
        animate={{ r: [8, 14], opacity: [0.4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
      />
      {/* Core dot */}
      <circle cx={x} cy={y} r={4} fill={statusColors[status]} opacity={0.9} />
      <circle cx={x} cy={y} r={2} fill="rgba(232, 220, 200, 0.8)" />

      {/* Label */}
      <text
        x={x + 10}
        y={y - 8}
        fill="rgba(232, 220, 200, 0.7)"
        fontSize="9"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.05em"
      >
        {label}
      </text>
    </motion.g>
  );
}
