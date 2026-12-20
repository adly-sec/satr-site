import type { ReactNode } from "react";

type SectionTagProps = {
  /** Two-digit index shown in orange mono (01, 02, …). */
  num: string;
  /** Tag copy, or the element carrying the section's heading id. */
  children: ReactNode;
};

/** The small orange index + rule + label that opens every section. */
export function SectionTag({ num, children }: SectionTagProps) {
  return (
    <p className="section-tag">
      <span className="section-tag__num">{num}</span>
      <span className="section-tag__rule" aria-hidden="true" />
      {children}
    </p>
  );
}
