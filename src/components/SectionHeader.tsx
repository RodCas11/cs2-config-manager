import { ReactNode } from "react";

export default function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h3 className="section-title">{title}</h3>
      <p className="section-sub">{subtitle}</p>
    </header>
  );
}
