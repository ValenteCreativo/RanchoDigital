import { NextResponse } from "next/server";
import { getTerritoryById } from "@/lib/data";

// In production: fetch from Open Meteo + real sensor feeds
// For demo: return mock data with slight randomization to simulate live updates

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const territory = getTerritoryById(params.id);

  if (!territory) {
    return NextResponse.json({ error: "Territory not found" }, { status: 404 });
  }

  const base = territory.environmental;

  // Simulate live sensor variance
  const jitter = (val: number, range: number) =>
    Math.round((val + (Math.random() - 0.5) * range) * 10) / 10;

  const liveData = {
    ...base,
    temperature: jitter(base.temperature, 2),
    humidity: Math.min(100, Math.max(0, jitter(base.humidity, 5))),
    rainfall: Math.max(0, jitter(base.rainfall, 3)),
    airQuality: Math.min(100, Math.max(0, jitter(base.airQuality, 3))),
    soilMoisture: Math.min(100, Math.max(0, jitter(base.soilMoisture, 4))),
    birdCount: Math.max(0, Math.round(base.birdCount + (Math.random() - 0.5) * 20)),
    lastUpdated: "just now",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(liveData, {
    headers: {
      "Cache-Control": "no-store", // Always fresh
    },
  });
}
