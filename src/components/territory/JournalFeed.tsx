"use client";

import { motion } from "framer-motion";
import { Journal } from "@/lib/data";

interface JournalFeedProps {
  journals: Journal[];
}

const typeStyles: Record<string, { color: string; label: string; icon: string }> = {
  observation: { color: "text-atmo-blue border-atmo-blue/30", label: "Observation", icon: "◎" },
  milestone: { color: "text-copper border-copper/30", label: "Milestone", icon: "◈" },
  alert: { color: "text-red-400 border-red-400/30", label: "Alert", icon: "⚠" },
  update: { color: "text-forest border-forest/30", label: "Update", icon: "◇" },
};

export default function JournalFeed({ journals }: JournalFeedProps) {
  return (
    <div className="p-6 rounded border border-sand/10 bg-bg-mid">
      <div className="flex items-center gap-3 mb-6">
        <h3 className="font-serif text-xl text-bone">Ranger Journal</h3>
        <span className="text-[9px] uppercase tracking-widest text-sand/30 px-2 py-0.5 border border-sand/10 rounded-sm">
          AI Generated
        </span>
      </div>

      <div className="space-y-4">
        {journals.map((journal, i) => {
          const style = typeStyles[journal.type];
          return (
            <motion.div
              key={journal.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-4 border-l border-sand/10 hover:border-copper/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[9px] uppercase tracking-widest px-1.5 py-0.5 border rounded-sm ${style.color}`}>
                  {style.icon} {style.label}
                </span>
                <span className="text-[9px] text-sand/30">{journal.date}</span>
              </div>
              <h4 className="text-sm font-medium text-sand mb-1">{journal.title}</h4>
              <p className="text-xs text-sand/40 leading-relaxed">{journal.content}</p>
              <div className="mt-2 text-[9px] text-sand/20">— {journal.author}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
