import { useState } from "react";
import { useWallet } from "../../context/WalletContext";

const PaymentForm = () => {
  const { deposit, withdraw, transfer } = useWallet();
  const [amount, setAmount] = useState(0);
  const [receiver, setReceiver] = useState("");

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <input
        type="number"
        placeholder="Enter amount"
        className="w-full border p-2 rounded"
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <div className="flex gap-3">
        <button
          onClick={() => deposit(amount)}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Deposit
        </button>

        <button
          onClick={() => withdraw(amount)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Withdraw
        </button>
      </div>

      <input
        type="text"
        placeholder="Receiver (Entrepreneur name)"
        className="w-full border p-2 rounded"
        onChange={(e) => setReceiver(e.target.value)}
      />

      <button
        onClick={() => transfer(amount, receiver)}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Transfer (Fund Deal)
      </button>
    </div>
  );
};

export default PaymentForm;