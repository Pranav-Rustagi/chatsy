import { useEffect, useState } from "react";

export const RESEND_COOLDOWN_SECONDS = 60;

export function useCooldown() {
  const [seconds, setSeconds] = useState(RESEND_COOLDOWN_SECONDS);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  return [seconds, () => setSeconds(RESEND_COOLDOWN_SECONDS)] as const;
}
