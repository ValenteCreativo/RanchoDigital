import { NextRequest, NextResponse } from "next/server";
import { getTerritoryById } from "@/lib/data";

interface MintRequest {
  territoryId: string;
  walletAddress: string;
  paymentTxHash?: string;
}

// In production: integrate with Rare Protocol SDK
// For demo: simulate the mint flow

export async function POST(request: NextRequest) {
  try {
    const body: MintRequest = await request.json();
    const { territoryId, walletAddress } = body;

    if (!territoryId || !walletAddress) {
      return NextResponse.json(
        { error: "territoryId and walletAddress are required" },
        { status: 400 }
      );
    }

    const territory = getTerritoryById(territoryId);
    if (!territory) {
      return NextResponse.json({ error: "Territory not found" }, { status: 404 });
    }

    // Simulate mint delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock response — in production this would call Rare Protocol
    const tokenId = Math.floor(Math.random() * 1000) + 1;
    const txHash = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`;

    const result = {
      success: true,
      tokenId,
      txHash,
      contractAddress: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
      network: "base",
      metadataUri: `https://frontier.xyz/api/metadata/${territoryId}`,
      collectible: {
        name: territory.collectible.name,
        edition: territory.collectible.edition,
        rarity: territory.collectible.rarity,
        traits: territory.collectible.traits,
        evolutionStage: territory.collectible.evolutionStage,
      },
      stewardRank: "Scout",
      mintedAt: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Mint failed" }, { status: 500 });
  }
}
