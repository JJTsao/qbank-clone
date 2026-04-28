import Link from "next/link";

const MY_PAPERS = [
  { id: "p001", name: "國一數學第3章複習卷", subject: "數學", questions: 20, score: 84, time: "18分鐘", date: "2026-04-27", status: "已完成" },
  { id: "p002", name: "英文時態綜合練習", subject: "英文", questions: 15, score: 78, time: "12分鐘", date: "2026-04-25", status: "已完成" },
  { id: "p003", name: "國文文言文閱讀測驗", subject: "國文", questions: 10, score: 72, time: "15分鐘", date: "2026-04-22", status: "已完成" },
  { id: "p004", name: "比例與比率練習卷", subject: "數學", questions: 12, score: null, time: null, date: "2026-04-28", status: "待完成" },
  { id: "p005", name: "自然科學細胞單元", subject: "自然", questions: 8, score: 62, time: "10分鐘", date: "2026-04-20", status: "已完成" },
];

function scoreColor(score: number | null) {
  if (score === null) return "var(--color-brown-muted)";
  if (score >= 85) return "var(--color-sage-deep)";
  if (score >= 70) return "var(--color-amber)";
  return "var(--color-coral)";
}

const SUBJECT_COLOR: Record<string, string> = {
  數學: "tag-blue",
  英文: "tag-orange",
  國文: "tag-amber",
  自然: "tag-sage",
  社會: "tag-coral",
};

export default function PapersPage() {
  const done = MY_PAPERS.filter(p => p.status === "已完成");
  const pending = MY_PAPERS.filter(p => p.status === "待完成");
  const avgScore = Math.round(done.reduce((sum, p) => sum + (p.score ?? 0), 0) / done.length);

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          📝 我的試卷
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          查閱老師指派的試卷與自主練習紀錄
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.75rem" }}>
        {[
          { label: "已完成試卷", value: done.length, unit: "份", color: "var(--color-sage-deep)" },
          { label: "待完成試卷", value: pending.length, unit: "份", color: "var(--color-coral)" },
          { label: "平均分數", value: avgScore, unit: "分", color: "var(--color-primary)" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "1.25rem 1.5rem" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 900, color: s.color }}>{s.value}<span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-brown-muted)", marginLeft: "0.25rem" }}>{s.unit}</span></div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pending */}
      {pending.length > 0 && (
        <div style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.875rem" }}>
            ⏳ 待完成
          </h2>
          {pending.map((p) => (
            <div key={p.id} className="card" style={{ padding: "1.25rem 1.5rem", marginBottom: "0.75rem", border: "2px solid var(--color-primary-light)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, color: "var(--color-brown)", marginBottom: "0.375rem" }}>{p.name}</div>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span className={`tag ${SUBJECT_COLOR[p.subject] ?? "tag-blue"}`}>{p.subject}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{p.questions} 題 · {p.date}</span>
                </div>
              </div>
              <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
                開始作答 →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Done */}
      <h2 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.875rem" }}>
        ✅ 已完成
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {done.map((p) => (
          <div key={p.id} className="card" style={{ padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700, color: "var(--color-brown)", marginBottom: "0.375rem" }}>{p.name}</div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <span className={`tag ${SUBJECT_COLOR[p.subject] ?? "tag-blue"}`}>{p.subject}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{p.questions} 題 · {p.time} · {p.date}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "1.5rem", fontWeight: 900, color: scoreColor(p.score) }}>{p.score}分</div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>得分</div>
              </div>
              <button style={{ padding: "0.375rem 0.875rem", borderRadius: "0.5rem", background: "var(--color-cream-deep)", border: "none", fontSize: "0.8rem", fontWeight: 600, color: "var(--color-brown-mid)", cursor: "pointer" }}>
                查看詳情
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
