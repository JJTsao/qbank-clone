import Link from "next/link";
import { CHAPTERS, STUDENTS } from "@/lib/mockData";

const ME = STUDENTS[0];

const TODAY_PAPERS = [
  { id: "p001", name: "國一數學第3章複習卷", questions: 20, teacher: "林美珠老師", time: "今日截止", done: false },
  { id: "p002", name: "英文時態綜合練習", questions: 15, teacher: "林美珠老師", time: "明日截止", done: true },
];

const RECOMMENDED = [
  { name: "比與比例 強化練習", tag: "⚠️ 弱點章節", questions: 10 },
  { name: "統計入門練習", tag: "⚠️ 弱點章節", questions: 8 },
  { name: "幾何基礎複習", tag: "📚 建議練習", questions: 12 },
];

const LEADERBOARD = [
  { name: "陳芸芸", score: 3120, rank: 1 },
  { name: "王小明", score: 2840, rank: 2, isMe: true },
  { name: "李建宏", score: 2490, rank: 3 },
  { name: "張雅婷", score: 2230, rank: 4 },
  { name: "林宥廷", score: 1980, rank: 5 },
];

const RANK_EMOJIS: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

export default function StudentDashboard() {
  const stats = [
    { label: "累積做題", value: `${ME.totalQuestions}`, sub: "道題目", emoji: "📚" },
    { label: "答對率", value: `${ME.accuracy}%`, sub: "高於班平均 7%", emoji: "🎯" },
    { label: "連續天數", value: `${ME.streak}`, sub: "天打卡不間斷", emoji: "🔥" },
    { label: "班級排名", value: `#${ME.rank}`, sub: "共 24 位學生", emoji: "🏆" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.375rem" }}>
          👋 嗨，{ME.name}！
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem" }}>
          {ME.school} · {ME.grade} {ME.class} · 2026年4月28日 星期二
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: "white", borderRadius: "1rem", padding: "1.25rem", boxShadow: "var(--shadow-card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", fontWeight: 600, marginBottom: "0.25rem" }}>{s.label}</div>
                <div style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--color-primary)", lineHeight: 1, marginBottom: "0.25rem" }}>{s.value}</div>
                <div style={{ fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>{s.sub}</div>
              </div>
              <div className="icon-bubble">{s.emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Tutor banner */}
      <Link
        href="/me/ai-tutor"
        style={{
          display: "flex",
          gap: "1.25rem",
          alignItems: "center",
          padding: "1.25rem 1.5rem",
          borderRadius: "1rem",
          background: "linear-gradient(135deg, var(--color-primary-dark), var(--color-primary), var(--color-amber))",
          color: "white",
          textDecoration: "none",
          marginBottom: "1.5rem",
          boxShadow: "0 6px 20px rgba(249,115,22,0.3)",
        }}
      >
        <span style={{ fontSize: "2.25rem" }}>🤖</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "0.25rem" }}>AI 助教</div>
          <div style={{ fontSize: "0.875rem", opacity: 0.9 }}>有不懂的題目？AI 幫你一步步解說，隨時提問</div>
        </div>
        <span style={{ fontSize: "1.25rem" }}>→</span>
      </Link>

      {/* Main content */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        {/* Today's tasks */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>今日任務</h3>
            <Link href="/me/practice" style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>
              自由練習 →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {TODAY_PAPERS.map((p) => (
              <div
                key={p.id}
                style={{
                  padding: "1rem",
                  borderRadius: "0.75rem",
                  background: "var(--color-cream-warm)",
                  opacity: p.done ? 0.7 : 1,
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.875rem", marginBottom: "0.375rem" }}>
                  {p.name}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                    {p.questions} 題 · {p.teacher} · {p.time}
                  </div>
                  {p.done ? (
                    <span className="tag tag-sage" style={{ fontSize: "0.7rem" }}>✓ 已完成</span>
                  ) : (
                    <Link
                      href={`/me/papers/${p.id}`}
                      className="btn-primary"
                      style={{ fontSize: "0.75rem", padding: "0.25rem 0.75rem" }}
                    >
                      開始 →
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <Link
              href="/me/practice"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.375rem",
                padding: "0.625rem",
                borderRadius: "0.75rem",
                border: "1.5px dashed var(--color-primary-light)",
                color: "var(--color-primary)",
                textDecoration: "none",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              + 加入自選練習
            </Link>
          </div>
        </div>

        {/* Weakness */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>本週弱點</h3>
            <Link href="/me/wrongbook" style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>
              錯題本 →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {CHAPTERS.filter((c) => c.accuracy < 75).map((ch) => (
              <div key={ch.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-brown)", fontWeight: 500 }}>{ch.name}</span>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: ch.accuracy < 60 ? "#DC2626" : "var(--color-amber)" }}>
                    {ch.accuracy}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${ch.accuracy}%`,
                      background: ch.accuracy < 60 ? "linear-gradient(90deg, #EF4444, #F97316)" : "linear-gradient(90deg, var(--color-amber), var(--color-primary-light))",
                    }}
                  />
                </div>
              </div>
            ))}
            <div style={{ padding: "0.625rem", borderRadius: "0.5rem", background: "var(--color-cream-warm)", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>
              🤖 AI 建議：重點加強「統計與機率」和「比與比例」，這兩個單元影響你的排名最大！
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Recommended + Leaderboard */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Recommended */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "0.25rem" }}>推薦練習</h3>
          <p style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginBottom: "1rem" }}>根據你的弱點 AI 精選</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {RECOMMENDED.map((r) => (
              <Link
                key={r.name}
                href="/me/practice"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.875rem 1rem",
                  borderRadius: "0.75rem",
                  background: "var(--color-cream-warm)",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, color: "var(--color-brown)", fontSize: "0.875rem" }}>{r.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginTop: "0.125rem" }}>
                    {r.tag} · {r.questions} 題
                  </div>
                </div>
                <span style={{ color: "var(--color-primary)", fontWeight: 700, fontSize: "0.875rem" }}>→</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>班級積分榜</h3>
            <span className="tag tag-orange" style={{ fontSize: "0.7rem" }}>本週</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {LEADERBOARD.map((item) => (
              <div
                key={item.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.625rem",
                  borderRadius: "0.625rem",
                  background: item.isMe ? "var(--color-cream-orange)" : "transparent",
                  border: item.isMe ? "1.5px solid var(--color-primary-light)" : "none",
                }}
              >
                <span style={{ fontSize: "1rem", width: "1.5rem", textAlign: "center" }}>
                  {RANK_EMOJIS[item.rank] ?? `${item.rank}`}
                </span>
                <div
                  style={{
                    width: "1.75rem",
                    height: "1.75rem",
                    borderRadius: "50%",
                    background: item.isMe ? "var(--color-primary)" : "var(--color-cream-deep)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    color: item.isMe ? "white" : "var(--color-brown-mid)",
                  }}
                >
                  {item.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: item.isMe ? 800 : 500, color: "var(--color-brown)" }}>
                    {item.name}
                  </span>
                  {item.isMe && (
                    <span className="tag tag-orange" style={{ marginLeft: "0.5rem", fontSize: "0.65rem", padding: "0.1rem 0.4rem" }}>
                      你
                    </span>
                  )}
                </div>
                <span style={{ fontWeight: 800, color: item.isMe ? "var(--color-primary)" : "var(--color-brown-mid)", fontSize: "0.875rem" }}>
                  {item.score.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
