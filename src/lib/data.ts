export interface Territory {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  country: string;
  coordinates: { lat: number; lng: number };
  description: string;
  longDescription: string;
  biome: string;
  area: string;
  stewards: number;
  sensors: number;
  status: "active" | "monitoring" | "critical";
  coverImage: string;
  gradient: string;
  environmental: EnvironmentalData;
  journals: Journal[];
  collectible: CollectiblePreview;
  sponsorPrice: number;
}

export interface EnvironmentalData {
  temperature: number;
  humidity: number;
  rainfall: number;
  birdActivity: "Low" | "Moderate" | "High" | "Very High";
  birdCount: number;
  airQuality: number;
  soilMoisture: number;
  canopyCover: number;
  lastUpdated: string;
  weeklyTrend: "up" | "down" | "stable";
  weeklyChange: number;
}

export interface Journal {
  id: string;
  date: string;
  title: string;
  content: string;
  type: "observation" | "milestone" | "alert" | "update";
  author: string;
}

export interface CollectiblePreview {
  name: string;
  edition: string;
  rarity: string;
  traits: { trait_type: string; value: string }[];
  evolutionStage: number;
  maxStages: number;
}

export const territories: Territory[] = [
  {
    id: "oaxaca-bioacoustic",
    name: "Oaxaca Bioacoustic Reserve",
    subtitle: "Sierra Norte · Bioacoustic Monitoring Zone",
    location: "Sierra Norte, Oaxaca",
    country: "México",
    coordinates: { lat: 17.4, lng: -96.7 },
    description: "A living acoustic archive of one of Mexico's most biodiverse mountain ranges.",
    longDescription:
      "Nestled in the cloud forests of Sierra Norte, this reserve monitors the acoustic signatures of over 340 bird species. Our bioacoustic sensors capture the pulse of the forest — from dawn choruses to nocturnal insect symphonies — creating a living record of ecological health.",
    biome: "Cloud Forest",
    area: "12,400 ha",
    stewards: 47,
    sensors: 8,
    status: "active",
    coverImage: "/territories/oaxaca.jpg",
    gradient: "from-forest/80 via-bg-dark/60 to-bg-dark",
    environmental: {
      temperature: 18,
      humidity: 84,
      rainfall: 12,
      birdActivity: "Very High",
      birdCount: 342,
      airQuality: 97,
      soilMoisture: 71,
      canopyCover: 89,
      lastUpdated: "2 min ago",
      weeklyTrend: "up",
      weeklyChange: 17,
    },
    journals: [
      {
        id: "j1",
        date: "May 14, 2026",
        title: "Bird activity increased 17% after rainfall",
        content:
          "Following three days of sustained rainfall, acoustic sensors recorded a significant surge in bird vocalizations. The dawn chorus reached peak intensity at 05:42 local time. Quetzal activity detected in sector 4.",
        type: "observation",
        author: "Ranger Agent",
      },
      {
        id: "j2",
        date: "May 10, 2026",
        title: "New steward milestone: 47 guardians",
        content:
          "The reserve welcomed its 47th steward this week. Community support has enabled the deployment of two additional bioacoustic sensors in the northern corridor.",
        type: "milestone",
        author: "Ranger Agent",
      },
      {
        id: "j3",
        date: "May 6, 2026",
        title: "Seasonal canopy shift detected",
        content:
          "Canopy cover measurements indicate early dry-season leaf drop in the lower elevations. Upper cloud forest remains at 94% coverage. Humidity sensors show stable moisture gradients.",
        type: "update",
        author: "Ranger Agent",
      },
    ],
    collectible: {
      name: "Frontier Steward #021",
      edition: "Oaxaca Bioacoustic Series",
      rarity: "Rare",
      traits: [
        { trait_type: "Territory", value: "Oaxaca Bioacoustic Reserve" },
        { trait_type: "Bird Activity", value: "Very High" },
        { trait_type: "Rainfall", value: "Moderate" },
        { trait_type: "Steward Rank", value: "Ranger" },
        { trait_type: "Season", value: "Dry Season" },
        { trait_type: "Biome", value: "Cloud Forest" },
      ],
      evolutionStage: 2,
      maxStages: 5,
    },
    sponsorPrice: 25,
  },
  {
    id: "patagonia-steppe",
    name: "Patagonia Steppe Station",
    subtitle: "Chubut Province · Wind & Soil Monitoring",
    location: "Chubut, Patagonia",
    country: "Argentina",
    coordinates: { lat: -44.0, lng: -68.5 },
    description: "Monitoring the vast silence of Patagonian steppe — wind, soil, and migratory birds.",
    longDescription:
      "At the edge of the world, this station tracks the ecological rhythms of the Patagonian steppe. Wind patterns, soil carbon, and the seasonal migrations of rheas and condors are recorded by a network of solar-powered sensors across 28,000 hectares of protected land.",
    biome: "Temperate Steppe",
    area: "28,000 ha",
    stewards: 23,
    sensors: 5,
    status: "monitoring",
    coverImage: "/territories/patagonia.jpg",
    gradient: "from-atmo-blue/60 via-bg-dark/60 to-bg-dark",
    environmental: {
      temperature: 8,
      humidity: 42,
      rainfall: 3,
      birdActivity: "Moderate",
      birdCount: 89,
      airQuality: 99,
      soilMoisture: 28,
      canopyCover: 12,
      lastUpdated: "8 min ago",
      weeklyTrend: "stable",
      weeklyChange: 2,
    },
    journals: [
      {
        id: "j4",
        date: "May 13, 2026",
        title: "Condor pair spotted in sector 2",
        content:
          "Thermal imaging sensors detected a breeding pair of Andean condors circling the northern ridge. Wind speeds averaging 65 km/h — optimal soaring conditions.",
        type: "observation",
        author: "Ranger Agent",
      },
      {
        id: "j5",
        date: "May 8, 2026",
        title: "Soil carbon baseline established",
        content:
          "First complete soil carbon measurement cycle completed. Baseline established at 2.3% organic matter. Data will inform future regenerative grazing protocols.",
        type: "milestone",
        author: "Ranger Agent",
      },
    ],
    collectible: {
      name: "Frontier Steward #089",
      edition: "Patagonia Steppe Series",
      rarity: "Uncommon",
      traits: [
        { trait_type: "Territory", value: "Patagonia Steppe Station" },
        { trait_type: "Bird Activity", value: "Moderate" },
        { trait_type: "Wind Speed", value: "High" },
        { trait_type: "Steward Rank", value: "Scout" },
        { trait_type: "Season", value: "Autumn" },
        { trait_type: "Biome", value: "Temperate Steppe" },
      ],
      evolutionStage: 1,
      maxStages: 5,
    },
    sponsorPrice: 15,
  },
  {
    id: "amazon-headwaters",
    name: "Amazon Headwaters Node",
    subtitle: "Madre de Dios · Canopy & Water Monitoring",
    location: "Madre de Dios",
    country: "Perú",
    coordinates: { lat: -12.5, lng: -70.1 },
    description: "Guarding the source — where Andean rivers become the Amazon.",
    longDescription:
      "At the confluence of Andean snowmelt and tropical forest, this node monitors water quality, canopy integrity, and the extraordinary biodiversity of one of Earth's most critical watersheds. Real-time sensors track deforestation pressure and ecosystem health.",
    biome: "Tropical Rainforest",
    area: "45,000 ha",
    stewards: 61,
    sensors: 12,
    status: "active",
    coverImage: "/territories/amazon.jpg",
    gradient: "from-forest/90 via-bg-dark/50 to-bg-dark",
    environmental: {
      temperature: 27,
      humidity: 96,
      rainfall: 28,
      birdActivity: "High",
      birdCount: 512,
      airQuality: 94,
      soilMoisture: 88,
      canopyCover: 96,
      lastUpdated: "1 min ago",
      weeklyTrend: "up",
      weeklyChange: 8,
    },
    journals: [
      {
        id: "j6",
        date: "May 14, 2026",
        title: "Record rainfall — sensors nominal",
        content:
          "28mm of rainfall recorded in the last 24 hours. All 12 sensors operating normally. Water quality index remains at 94/100. No deforestation alerts in the monitoring zone.",
        type: "update",
        author: "Ranger Agent",
      },
      {
        id: "j7",
        date: "May 11, 2026",
        title: "512 species detected this week",
        content:
          "Acoustic and visual sensors identified 512 distinct bird species — a new weekly record for this node. Harpy eagle vocalizations confirmed in the eastern sector.",
        type: "milestone",
        author: "Ranger Agent",
      },
    ],
    collectible: {
      name: "Frontier Steward #003",
      edition: "Amazon Headwaters Series",
      rarity: "Epic",
      traits: [
        { trait_type: "Territory", value: "Amazon Headwaters Node" },
        { trait_type: "Bird Activity", value: "High" },
        { trait_type: "Rainfall", value: "Heavy" },
        { trait_type: "Steward Rank", value: "Guardian" },
        { trait_type: "Season", value: "Wet Season" },
        { trait_type: "Biome", value: "Tropical Rainforest" },
      ],
      evolutionStage: 3,
      maxStages: 5,
    },
    sponsorPrice: 40,
  },
];

export const getTerritoryById = (id: string): Territory | undefined =>
  territories.find((t) => t.id === id);

export const rarityColors: Record<string, string> = {
  Common: "text-sand/60",
  Uncommon: "text-atmo-blue",
  Rare: "text-copper",
  Epic: "text-muted-orange",
  Legendary: "text-yellow-400",
};

export const statusColors: Record<string, string> = {
  active: "bg-forest text-sand",
  monitoring: "bg-atmo-blue/20 text-atmo-blue",
  critical: "bg-red-900/30 text-red-400",
};

export const statusLabels: Record<string, string> = {
  active: "Active",
  monitoring: "Monitoring",
  critical: "Alert",
};
