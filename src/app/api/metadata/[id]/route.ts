import { NextResponse } from "next/server";
import { getTerritoryById } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const territory = getTerritoryById(params.id);

  if (!territory) {
    return NextResponse.json({ error: "Territory not found" }, { status: 404 });
  }

  const { environmental, collectible } = territory;

  // Dynamic metadata — evolves with environmental data
  const metadata = {
    name: collectible.name,
    description: `Guardian of ${territory.name}. A living record of the ${territory.biome} ecosystem in ${territory.location}.`,
    image: `https://frontier.xyz/api/image/${territory.id}`,
    external_url: `https://frontier.xyz/collectible/${territory.id}`,
    attributes: [
      ...collectible.traits,
      { trait_type: "Temperature", value: `${environmental.temperature}°C` },
      { trait_type: "Humidity", value: `${environmental.humidity}%` },
      { trait_type: "Air Quality Index", value: environmental.airQuality },
      { trait_type: "Canopy Cover", value: `${environmental.canopyCover}%` },
      { trait_type: "Species Count", value: environmental.birdCount },
      { trait_type: "Evolution Stage", value: collectible.evolutionStage },
      { trait_type: "Territory", value: territory.name },
      { trait_type: "Country", value: territory.country },
      { trait_type: "Stewards", value: territory.stewards },
    ],
    properties: {
      territory_id: territory.id,
      biome: territory.biome,
      last_updated: new Date().toISOString(),
      evolution_stage: collectible.evolutionStage,
      max_stages: collectible.maxStages,
    },
  };

  return NextResponse.json(metadata, {
    headers: {
      "Cache-Control": "public, max-age=300", // 5 min cache — data is live
    },
  });
}
