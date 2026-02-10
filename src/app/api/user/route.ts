import { NextRequest, NextResponse } from "next/server";
import { getConnection, getPublicKey, getUserPda, MARKET_CONFIG } from "@/lib/percolator";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const wallet = searchParams.get("wallet");

    if (!wallet) {
      return NextResponse.json(
        { success: false, error: "Wallet address required" },
        { status: 400 }
      );
    }

    const connection = getConnection();
    const walletPubkey = getPublicKey(wallet);
    const userPda = getUserPda(walletPubkey);

    // Check if user account exists
    const userInfo = await connection.getAccountInfo(userPda);

    if (!userInfo) {
      return NextResponse.json({
        success: true,
        initialized: false,
        user: null,
      });
    }

    // In production, decode the account data to get:
    // - collateral balance
    // - open positions
    // - unrealized PnL
    // - margin used

    // Mock user data for now
    return NextResponse.json({
      success: true,
      initialized: true,
      user: {
        wallet,
        pda: userPda.toBase58(),
        collateral: "0.00",
        positions: [],
        unrealizedPnl: "0.00",
        marginUsed: "0%",
        availableBalance: "0.00",
      },
    });
  } catch (error) {
    console.error("User API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
