import type { Metadata } from "next";
import { LoginForm } from "@/components/login/login-form";

export const metadata: Metadata = {
  title: "Sign in — BRD Travel",
  description:
    "Secure sign-in for the BRD Travel corporate travel POC (India demo).",
};
import { LoginMarketing } from "@/components/login/login-marketing";

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        <LoginMarketing />
        <div className="flex justify-center lg:justify-end">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
