import Sidebar from "@/components/Sidebar";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 4rem)" }}>
      <Sidebar />
      <main style={{ flex: 1, overflow: "auto", background: "var(--color-cream-warm)" }}>
        {children}
      </main>
    </div>
  );
}
