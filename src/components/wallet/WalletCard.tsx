import { useWallet } from "../../context/WalletContext";

const WalletCard = () => {
  const { balance } = useWallet();

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-xl shadow-lg">
      <h2 className="text-lg font-semibold">Wallet Balance</h2>
      <p className="text-3xl font-bold mt-2">${balance.toFixed(2)}</p>
    </div>
  );
};

export default WalletCard;