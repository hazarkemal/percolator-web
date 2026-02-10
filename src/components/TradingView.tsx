"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMarket } from "@/hooks/useMarket";

export function TradingView() {
  const { publicKey, connected } = useWallet();
  const { market, loading } = useMarket();
  const [orderSize, setOrderSize] = useState("");
  const [leverage, setLeverage] = useState("5");
  const [side, setSide] = useState<"long" | "short">("long");
  
  const price = market?.price || "0.00";

  const handleTrade = async () => {
    if (!connected) return;
    // TODO: Integrate with percolator-cli commands
    console.log("Trade:", { side, orderSize, leverage });
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      {/* Header */}
      <header className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-emerald-400">☕ Percolator</h1>
          <span className="text-zinc-500">SOL/USD Perpetuals</span>
          <span className="px-2 py-1 bg-yellow-600/20 text-yellow-400 text-xs rounded">
            {market?.network || "devnet"}
          </span>
          {loading && <span className="text-zinc-500 text-sm animate-pulse">Loading...</span>}
        </div>
        <WalletMultiButton />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Price Panel */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-400 text-sm">Mark Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white">${price}</div>
            <div className="text-emerald-400 text-sm mt-1">+2.34%</div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-zinc-500">24h High</span>
                <div className="text-white">$145.20</div>
              </div>
              <div>
                <span className="text-zinc-500">24h Low</span>
                <div className="text-white">$138.90</div>
              </div>
              <div>
                <span className="text-zinc-500">Open Interest</span>
                <div className="text-white">$1.2M</div>
              </div>
              <div>
                <span className="text-zinc-500">Funding Rate</span>
                <div className="text-emerald-400">+0.01%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Panel */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-400 text-sm">Place Order</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="long" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-zinc-800">
                <TabsTrigger
                  value="long"
                  onClick={() => setSide("long")}
                  className="data-[state=active]:bg-emerald-600"
                >
                  Long
                </TabsTrigger>
                <TabsTrigger
                  value="short"
                  onClick={() => setSide("short")}
                  className="data-[state=active]:bg-red-600"
                >
                  Short
                </TabsTrigger>
              </TabsList>
              <TabsContent value="long" className="mt-4 space-y-4">
                <div>
                  <Label className="text-zinc-400">Size (SOL)</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={orderSize}
                    onChange={(e) => setOrderSize(e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-white mt-1"
                  />
                </div>
                <div>
                  <Label className="text-zinc-400">Leverage</Label>
                  <div className="flex gap-2 mt-1">
                    {["2", "5", "10", "20"].map((lev) => (
                      <Button
                        key={lev}
                        variant={leverage === lev ? "default" : "outline"}
                        size="sm"
                        onClick={() => setLeverage(lev)}
                        className={
                          leverage === lev
                            ? "bg-emerald-600"
                            : "border-zinc-700 text-zinc-400"
                        }
                      >
                        {lev}x
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="pt-4 space-y-2 text-sm text-zinc-400">
                  <div className="flex justify-between">
                    <span>Entry Price</span>
                    <span className="text-white">${price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Liquidation Price</span>
                    <span className="text-red-400">
                      ${(parseFloat(price) * 0.9).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fee</span>
                    <span className="text-white">0.1%</span>
                  </div>
                </div>
                <Button
                  onClick={handleTrade}
                  disabled={!connected || !orderSize}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {connected ? "Open Long" : "Connect Wallet"}
                </Button>
              </TabsContent>
              <TabsContent value="short" className="mt-4 space-y-4">
                <div>
                  <Label className="text-zinc-400">Size (SOL)</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={orderSize}
                    onChange={(e) => setOrderSize(e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-white mt-1"
                  />
                </div>
                <div>
                  <Label className="text-zinc-400">Leverage</Label>
                  <div className="flex gap-2 mt-1">
                    {["2", "5", "10", "20"].map((lev) => (
                      <Button
                        key={lev}
                        variant={leverage === lev ? "default" : "outline"}
                        size="sm"
                        onClick={() => setLeverage(lev)}
                        className={
                          leverage === lev
                            ? "bg-red-600"
                            : "border-zinc-700 text-zinc-400"
                        }
                      >
                        {lev}x
                      </Button>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={handleTrade}
                  disabled={!connected || !orderSize}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  {connected ? "Open Short" : "Connect Wallet"}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Account Panel */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-400 text-sm">Account</CardTitle>
          </CardHeader>
          <CardContent>
            {connected ? (
              <div className="space-y-4">
                <div className="p-4 bg-zinc-800 rounded-lg">
                  <div className="text-zinc-500 text-sm">Collateral</div>
                  <div className="text-2xl font-bold text-white">0.00 SOL</div>
                  <div className="text-zinc-500 text-sm mt-1">≈ $0.00</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="border-emerald-600 text-emerald-400 hover:bg-emerald-600/20"
                  >
                    Deposit
                  </Button>
                  <Button
                    variant="outline"
                    className="border-zinc-600 text-zinc-400 hover:bg-zinc-600/20"
                  >
                    Withdraw
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-zinc-400">
                    <span>Unrealized PnL</span>
                    <span className="text-white">$0.00</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Margin Used</span>
                    <span className="text-white">0%</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Available Balance</span>
                    <span className="text-white">0.00 SOL</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-zinc-500 mb-4">
                  Connect wallet to view account
                </div>
                <WalletMultiButton />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Positions Table */}
      <Card className="mt-4 bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-400 text-sm">Open Positions</CardTitle>
        </CardHeader>
        <CardContent>
          {connected ? (
            <div className="text-center py-8 text-zinc-500">
              No open positions
            </div>
          ) : (
            <div className="text-center py-8 text-zinc-500">
              Connect wallet to view positions
            </div>
          )}
        </CardContent>
      </Card>

      {/* Footer */}
      <footer className="mt-8 text-center text-zinc-600 text-sm">
        <div>Devnet Only • Not Financial Advice • Use at Own Risk</div>
        <div className="mt-1">
          Built on{" "}
          <a
            href="https://github.com/aeyakovenko/percolator-cli"
            className="text-emerald-400 hover:underline"
          >
            Percolator
          </a>{" "}
          by Anatoly Yakovenko
        </div>
      </footer>
    </div>
  );
}
