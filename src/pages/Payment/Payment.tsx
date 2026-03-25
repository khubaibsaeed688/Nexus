import WalletCard from "../../components/wallet/WalletCard";
import PaymentForm from "../../components/wallet/PaymentForm";
import TransactionTable from "../../components/wallet/TransactionTable";

const Payment = () => {
  return (
    <div className="p-8 space-y-6">
      <WalletCard />
      <PaymentForm />
      <TransactionTable />
    </div>
  );
};

export default Payment;