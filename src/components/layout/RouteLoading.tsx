import { PageLoader } from "@/components/layout/PageLoader";
import { PlatformShell } from "@/components/layout/PlatformShell";

export function RouteLoading() {
  return (
    <PlatformShell>
      <PageLoader />
    </PlatformShell>
  );
}
