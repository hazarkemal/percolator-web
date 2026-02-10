import { NextResponse } from "next/server";
import { MARKET_CONFIG, getConnection, getPublicKey } from "@/lib/percolator";

export async function GET() {
  try {
    const connection = getConnection();

    // Get oracle price (mock for now - real implementation would read from Chainlink)
    // In production, this would call the oracle account and decode the price
    const mockPrice = 142.5 + (Math.random() - 0.5) * 5; // ~$140-145

    // Get slab account info to check market status
    const slabPubkey = getPublicKey(MARKET_CONFIG.slab);
    const slabInfo = await connection.getAccountInfo(slabPubkey);

    return NextResponse.json({
      success: true,
      market: {
        ...MARKET_CONFIG,
        price: mockPrice.toFixed(2),
        status: slabInfo ? "active" : "inactive",
        network: "devnet",
      },
    });
  } catch (error) {
    console.error("Market API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
