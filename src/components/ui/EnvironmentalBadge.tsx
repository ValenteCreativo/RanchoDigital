import { cn } from "@/lib/utils";

interface EnvironmentalBadgeProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: string;
  trend?: "up" | "down" | "stable";
  className?: string;
}

export default function EnvironmentalBadge({
  label,
  value,
  unit,
  icon,
  trend,
  className,
}: EnvironmentalBadgeProps) {
  const trendIcon = trend === "up" ? "↑" : trend === "down" ? "↓" : "—";
  const trendColor =
    trend === "up"
      ? "text-forest"
      : trend === "down"
      ? "text-red-400"
      : "text-sand/40";

  return (
    <div
      className={cn(
        "flex flex-col gap-0.5 px-3 py-2 rounded border border-sand/10 bg-sand/5 backdrop-blur-sm",
        className
      )}
    >
      <span className="text-[10px] uppercase tracking-widest text-sand/40 font-medium">
        {icon && <span className="mr-1">{icon}</span>}
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        <span className="text-lg font-light text-sand">{value}</span>
        {unit && <span className="text-xs text-sand/50">{unit}</span>}
        {trend && (
          <span className={cn("text-xs ml-1", trendColor)}>{trendIcon}</span>
        )}
      </div>
    </div>
  );
}
