import { isConnected, getPublicKey } from "@stellar/freighter-api";

interface WalletConnectProps {
  onConnect: (address: string) => void;
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
  const handleConnect = async () => {
    const connected = await isConnected();
    if (!connected) {
      alert("Please install Freighter wallet extension.");
      return;
    }
    const pubKey = await getPublicKey();
    onConnect(pubKey);
  };

  return (
    <div className="wallet-connect">
      <button className="btn-primary" onClick={handleConnect}>
        Connect Stellar Wallet
      </button>
    </div>
  );
}
