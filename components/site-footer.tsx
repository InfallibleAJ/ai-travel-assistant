export function SiteFooter() {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-app-border bg-app-footer-bg/95 pt-2.5 backdrop-blur-md pb-[max(0.625rem,env(safe-area-inset-bottom))] md:left-56 lg:left-60"
    >
      <div className="flex items-center justify-center px-4 md:px-6 lg:px-8">
        <p className="text-center text-xs text-app-muted">
          BRD Travel · corporate travel POC
        </p>
      </div>
    </footer>
  );
}
