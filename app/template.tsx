import type { ReactNode } from "react";

/* Monté à chaque navigation : fondu doux entre les pages. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="apparition-page">{children}</div>;
}
