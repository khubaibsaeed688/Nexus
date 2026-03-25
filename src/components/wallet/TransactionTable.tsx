import { useWallet } from "../../context/WalletContext";

const TransactionTable = () => {
  const { transactions } = useWallet();

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-6">
      <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th>Amount</th>
            <th>Sender</th>
            <th>Receiver</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id} className="border-b">
              <td>${tx.amount}</td>
              <td>{tx.sender}</td>
              <td>{tx.receiver}</td>
              <td>{tx.status}</td>
              <td>{tx.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;