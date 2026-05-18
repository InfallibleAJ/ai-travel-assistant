import { AmbientBackdrop } from "@/components/ambient-backdrop";
import { MobileHeader } from "@/components/mobile-header";
import { TopBar } from "@/components/top-bar";
import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";

export default function PortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AmbientBackdrop />
      <div className="relative flex min-h-dvh w-full flex-1">
        <Sidebar />
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
          <MobileHeader />
          <TopBar />
          <main className="flex w-full min-w-0 flex-1 flex-col px-4 pb-[calc(3.75rem+env(safe-area-inset-bottom))] pt-4 md:px-6 md:pt-6 lg:px-8">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
