import Link from "next/link";
import {
  STUDENTS,
  CHAPTERS,
  ACTIVITY_FEED,
  RECENT_PAPERS,
} from "@/lib/mockData";

const RANK_EMOJIS = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣"];

export default function TeacherDashboard() {
  const stats = [
    { label: "班級學生數", value: "24", sub: "1年3班", emoji: "👥" },
    { label: "本月組卷份數", value: "18", sub: "較上月 +3", emoji: "📝" },
    { label: "平均答對率", value: "79%", sub: "全國平均 72%", emoji: "🎯" },
    { label: "待批改份數", value: "3", sub: "需要您的回覆", emoji: "⏳" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "0.375rem",
            }}
          >
            👋 早安，林美珠老師！
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem" }}>
            大安補習班 · 1年3班 · 24位學生 · 2026年4月28日
          </p>
        </div>
        <Link href="/teacher/compose" className="btn-primary">
          ✨ 智能組卷
        </Link>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: "white",
              borderRadius: "1rem",
              padding: "1.25rem",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", fontWeight: 600, marginBottom: "0.25rem" }}>
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: 900,
                    color: "var(--color-primary)",
                    lineHeight: 1,
                    marginBottom: "0.25rem",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>{s.sub}</div>
              </div>
              <div className="icon-bubble">{s.emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Content grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
          marginBottom: "1.5rem",
        }}
      >
        {/* Activity feed */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>
              班級即時動態
            </h3>
            <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>即時更新</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {ACTIVITY_FEED.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "flex-start",
                  paddingBottom: "0.875rem",
                  borderBottom: i < ACTIVITY_FEED.length - 1 ? "1px solid var(--color-cream-deep)" : "none",
                }}
              >
                <div
                  style={{
                    width: "2rem",
                    height: "2rem",
                    borderRadius: "50%",
                    background: "var(--color-cream-deep)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.875rem",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.85rem", color: "var(--color-brown)", fontWeight: 500 }}>
                    <strong>{item.student}</strong> {item.action}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.25rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-primary)", fontWeight: 700 }}>
                      {item.score}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                      {item.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent papers */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>近期試卷</h3>
            <Link href="/teacher/papers" style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>
              全部 →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {RECENT_PAPERS.map((paper) => (
              <Link
                key={paper.id}
                href={`/teacher/papers/${paper.id}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  padding: "1rem",
                  borderRadius: "0.75rem",
                  background: "var(--color-cream-warm)",
                  transition: "background 0.15s",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>
                  {paper.name}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                    {paper.questions} 題 · {paper.date}
                  </span>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-brown-mid)" }}>
                      完成率 {paper.completion}%
                    </span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-primary)" }}>
                      均分 {paper.avgScore}
                    </span>
                  </div>
                </div>
                <div className="progress-bar" style={{ marginTop: "0.5rem" }}>
                  <div className="progress-fill" style={{ width: `${paper.completion}%` }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
        }}
      >
        {/* Weakness heatmap preview */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>班級弱點熱圖</h3>
            <Link href="/teacher/analytics" style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}>
              完整 →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {CHAPTERS.map((ch) => (
              <div key={ch.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-brown)", fontWeight: 500 }}>{ch.name}</span>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: ch.accuracy < 60 ? "#DC2626" : ch.accuracy < 75 ? "var(--color-amber)" : "var(--color-sage-deep)",
                    }}
                  >
                    {ch.accuracy}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${ch.accuracy}%`,
                      background:
                        ch.accuracy < 60
                          ? "linear-gradient(90deg, #EF4444, #F97316)"
                          : ch.accuracy < 75
                          ? "linear-gradient(90deg, var(--color-amber), var(--color-primary-light))"
                          : "linear-gradient(90deg, var(--color-sage-dark), var(--color-sage))",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            積分排行 Top 5
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {STUDENTS.slice(0, 5).map((student, i) => (
              <Link
                key={student.id}
                href={`/teacher/students/${student.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  textDecoration: "none",
                  padding: "0.5rem",
                  borderRadius: "0.625rem",
                  transition: "background 0.15s",
                }}
              >
                <span style={{ fontSize: "1.1rem", width: "1.75rem", textAlign: "center" }}>
                  {RANK_EMOJIS[i]}
                </span>
                <div
                  style={{
                    width: "2rem",
                    height: "2rem",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {student.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.875rem" }}>
                    {student.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                    {student.school}
                  </div>
                </div>
                <span style={{ fontWeight: 900, color: "var(--color-primary)", fontSize: "0.9rem" }}>
                  {student.score.toLocaleString()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
