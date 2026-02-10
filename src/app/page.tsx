import { WalletProvider } from "@/components/WalletProvider";
import { TradingView } from "@/components/TradingView";

export default function Home() {
  return (
    <WalletProvider>
      <TradingView />
    </WalletProvider>
  );
}
