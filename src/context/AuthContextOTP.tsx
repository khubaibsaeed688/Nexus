import { createContext, useContext, useState } from "react";

interface User {
  email: string;
  role: "Investor" | "Entrepreneur";
}

interface AuthContextType {
  user: User | null;
  loginStep: "credentials" | "otp";
  login: (email: string, role: User["role"]) => void;
  verifyOTP: (otp: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<User | null>(null);
  const [loginStep, setLoginStep] = useState<"credentials" | "otp">(
    "credentials"
  );

  const login = (email: string, role: User["role"]) => {
    setUser({ email, role });
    setLoginStep("otp");
  };

  const verifyOTP = (otp: string) => {
    if (otp === "123456") {
      setLoginStep("credentials");
    } else {
      alert("Invalid OTP");
      setUser(null);
      setLoginStep("credentials");
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{ user, loginStep, login, verifyOTP, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;