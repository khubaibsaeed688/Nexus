import React, { createContext, useContext, useState } from "react";

export interface Transaction {
  id: string;
  type: "deposit" | "withdraw" | "transfer";
  amount: number;
  sender: string;
  receiver: string;
  status: "completed" | "pending";
  date: string;
}

interface WalletContextType {
  balance: number;
  transactions: Transaction[];
  deposit: (amount: number) => void;
  withdraw: (amount: number) => void;
  transfer: (amount: number, receiver: string) => void;
}

const WalletContext = createContext<WalletContextType | null>(null);

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [balance, setBalance] = useState(1000);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const deposit = (amount: number) => {
    setBalance(prev => prev + amount);

    addTransaction({
      id: Date.now().toString(),
      type: "deposit",
      amount,
      sender: "Bank",
      receiver: "You",
      status: "completed",
      date: new Date().toLocaleString(),
    });
  };

  const withdraw = (amount: number) => {
    if (amount > balance) return;

    setBalance(prev => prev - amount);

    addTransaction({
      id: Date.now().toString(),
      type: "withdraw",
      amount,
      sender: "You",
      receiver: "Bank",
      status: "completed",
      date: new Date().toLocaleString(),
    });
  };

  const transfer = (amount: number, receiver: string) => {
    if (amount > balance) return;

    setBalance(prev => prev - amount);

    addTransaction({
      id: Date.now().toString(),
      type: "transfer",
      amount,
      sender: "You",
      receiver,
      status: "completed",
      date: new Date().toLocaleString(),
    });
  };

  return (
    <WalletContext.Provider value={{ balance, transactions, deposit, withdraw, transfer }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) throw new Error("useWallet must be used inside WalletProvider");
  return context;
};