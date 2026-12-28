"use client";

import { useState } from "react";
import { OtpForm } from "@/components/auth/otp-form";
import { SignUpForm } from "@/components/auth/sign-up-form";

export function SignUpFlow() {
  const [email, setEmail] = useState<string | null>(null);

  return email ? (
    <OtpForm email={email} onChangeEmail={() => setEmail(null)} />
  ) : (
    <SignUpForm onSent={setEmail} />
  );
}
