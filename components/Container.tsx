import type { ReactNode } from "react";

/** Shared page container: max-width 1280px with the responsive inline padding. */
export function Container({ children }: { children: ReactNode }) {
  return <div className="shell">{children}</div>;
}
