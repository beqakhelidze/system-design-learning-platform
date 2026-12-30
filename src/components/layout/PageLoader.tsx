import { LogoLoader } from "@/components/brand/LogoLoader";

export function PageLoader() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-10 flex items-center justify-center bg-background"
      role="status"
      aria-live="polite"
    >
      <LogoLoader className="h-20 w-20" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
