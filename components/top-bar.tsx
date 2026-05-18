"use client";

import { UserMenu } from "@/components/user-menu";

export function TopBar() {
  return (
    <header className="sticky top-0 z-20 hidden border-b border-app-border bg-app-header-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur-md md:block">
      <div className="flex h-14 items-center justify-end gap-4 px-6 lg:px-8">
        <UserMenu />
      </div>
    </header>
  );
}
