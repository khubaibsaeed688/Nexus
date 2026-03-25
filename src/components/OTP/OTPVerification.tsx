import { useState } from "react";
import { useAuth } from "../../context/AuthContextOTP";
import { useNavigate } from "react-router-dom";

export default function OTPVerification() {
  const { verifyOTP, user } = useAuth();
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = () => {
    verifyOTP(otp);

    if (otp === "123456") {
      if (user?.role === "Investor") navigate("/investor-dashboard");
      else navigate("/entrepreneur-dashboard");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">Enter OTP</h2>

      <input
        type="text"
        maxLength={6}
        placeholder="123456"
        className="w-full border p-3 rounded mb-4 text-center tracking-widest"
        onChange={(e) => setOtp(e.target.value)}
      />

      <button
        onClick={handleVerify}
        className="w-full bg-green-600 text-white py-3 rounded"
      >
        Verify
      </button>
    </div>
  );
}