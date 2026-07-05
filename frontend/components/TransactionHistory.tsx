import { useEffect, useState } from "react";

interface Transaction {
  id: string;
  type: string;
  amount: string;
  timestamp: string;
}

export function TransactionHistory({ address }: { address: string }) {
  const [txns, setTxns] = useState<Transaction[]>([]);

  useEffect(() => {
    fetch(`https://horizon-testnet.stellar.org/accounts/${address}/payments?limit=10`)
      .then((r) => r.json())
      .then((data) => setTxns(data._embedded?.records ?? []))
      .catch(() => setTxns([]));
  }, [address]);

  if (!txns.length) return <p>No transactions yet.</p>;

  return (
    <table className="txn-table">
      <thead>
        <tr><th>Type</th><th>Amount</th><th>Date</th></tr>
      </thead>
      <tbody>
        {txns.map((tx) => (
          <tr key={tx.id}>
            <td>{tx.type}</td>
            <td>{tx.amount}</td>
            <td>{new Date(tx.timestamp).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
