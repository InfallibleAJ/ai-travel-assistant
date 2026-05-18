import { LoginBackdrop } from "@/components/login/login-backdrop";

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LoginBackdrop />
      <div className="relative z-10 flex min-h-dvh flex-1 flex-col">{children}</div>
    </>
  );
}
