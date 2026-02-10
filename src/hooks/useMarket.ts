"use client";

import { useState, useEffect } from "react";

interface MarketData {
  price: string;
  status: string;
  network: string;
  riskParams: {
    maintenanceMargin: number;
    initialMargin: number;
    tradingFee: number;
  };
}

export function useMarket() {
  const [market, setMarket] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        const res = await fetch("/api/market");
        const data = await res.json();
        if (data.success) {
          setMarket(data.market);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch market");
      } finally {
        setLoading(false);
      }
    };

    fetchMarket();
    
    // Refresh every 10 seconds
    const interval = setInterval(fetchMarket, 10000);
    return () => clearInterval(interval);
  }, []);

  return { market, loading, error };
}
