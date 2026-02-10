import { Connection, PublicKey } from "@solana/web3.js";

// Devnet market configuration from percolator-cli
export const MARKET_CONFIG = {
  programId: "2SSnp35m7FQ7cRLNKGdW5UzjYFF6RBUNq7d3m5mqNByp",
  slab: "A7wQtRT9DhFqYho8wTVqQCDc7kYPTUXGPATiyVbZKVFs",
  mint: "So11111111111111111111111111111111111111112", // Wrapped SOL
  vault: "63juJmvm1XHCHveWv9WdanxqJX6tD6DLFTZD7dvH12dc",
  vaultPda: "4C6cZFwwDnEyL81YZPY9xBUnnBuM9gWHcvjpHa71y3V6",
  oracle: "99B2bTijsU6f1GCT73HmdR7HCFFjGMBcPZY6jZ96ynrR", // Chainlink SOL/USD
  type: "INVERTED", // price = 1/SOL in USD terms
  riskParams: {
    maintenanceMargin: 0.05, // 5%
    initialMargin: 0.1, // 10%
    tradingFee: 0.001, // 10 bps (0.1%)
  },
  lps: [
    {
      index: 0,
      name: "Passive Matcher (50bps spread)",
      pda: "7YgxweQCVnBDfnP7hBdrBLV5NXpSLPS9mx6fgaGnH3jd",
      matcherCtx: "5n3jT6iy9TK3XNMQarC1sK26zS8ofjLG3dvE9iDEFYhK",
    },
    {
      index: 4,
      name: "vAMM Matcher (5bps fee + 10bps spread)",
      pda: "CwfVwVayiuVxXmagcP8Rha7eow29NUtHzFNdzikCzA8h",
      matcherCtx: "BUWfYszAAUuGkGiaMT9ahnkHeHFQ5MbC7STQdhS28cZF",
    },
  ],
};

export const RPC_ENDPOINT = "https://api.devnet.solana.com";

export function getConnection() {
  return new Connection(RPC_ENDPOINT, "confirmed");
}

export function getPublicKey(key: string) {
  return new PublicKey(key);
}

// Calculate user PDA for a given wallet
export function getUserPda(wallet: PublicKey): PublicKey {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("user"), wallet.toBuffer()],
    new PublicKey(MARKET_CONFIG.programId)
  );
  return pda;
}

// Price conversion for inverted market
export function formatPrice(rawPrice: number): number {
  // For inverted market, price = 1/SOL_USD
  // So if SOL is $142, rawPrice ≈ 0.00704
  // We display as 1/rawPrice = $142
  return rawPrice > 0 ? 1 / rawPrice : 0;
}
