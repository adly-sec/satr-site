import type { ReactNode } from "react";

/** The 12-column editorial grid every section sits on. */
export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid-12">{children}</div>;
}
