import { useState } from "react";
import { MainLayout } from "../layouts/MainLayout";
import { WalletConnect } from "../components/WalletConnect";
import { TransactionHistory } from "../components/TransactionHistory";

export default function Dashboard() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  return (
    <MainLayout>
      <div className="dashboard-container">
        <h1>Agent Dashboard</h1>
        <WalletConnect onConnect={setWalletAddress} />
        {walletAddress && <TransactionHistory address={walletAddress} />}
      </div>
    </MainLayout>
  );
}
