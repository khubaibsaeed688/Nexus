import { useMemo } from "react";

interface Props {
  password: string;
}

export default function PasswordStrengthMeter({ password }: Props) {
  const strength = useMemo(() => {
    let score = 0;
    if (password.length > 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const getLabel = () => {
    if (strength <= 1) return "Weak";
    if (strength === 2) return "Moderate";
    if (strength >= 3) return "Strong";
  };

  const getColor = () => {
    if (strength <= 1) return "bg-red-500";
    if (strength === 2) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="mt-2">
      <div className="h-2 w-full bg-gray-200 rounded">
        <div
          className={`h-2 rounded ${getColor()}`}
          style={{ width: `${(strength / 4) * 100}%` }}
        />
      </div>
      <p className="text-sm mt-1">{getLabel()}</p>
    </div>
  );
}