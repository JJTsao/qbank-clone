"use client";

import { useState } from "react";
import { DAILY_STATS, CHAPTERS, STUDENTS } from "@/lib/mockData";

const TIME_RANGES = ["7天", "30天", "60天", "90天"];

const TIME_DIST = [
  { label: "< 30秒", count: 28 },
  { label: "30–60秒", count: 45 },
  { label: "1–2分鐘", count: 62 },
  { label: "2–5分鐘", count: 38 },
  { label: "> 5分鐘", count: 12 },
];
const MAX_TIME = Math.max(...TIME_DIST.map((t) => t.count));

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7天");

  const totalQuestions = DAILY_STATS.reduce((a, b) => a + b.questions, 0);
  const avgAccuracy = Math.round(DAILY_STATS.reduce((a, b) => a + b.accuracy, 0) / DAILY_STATS.length);
  const maxQuestions = Math.max(...DAILY_STATS.map((d) => d.questions));

  const stats = [
    { label: "總做題數", value: totalQuestions, sub: "較上週 +18%", emoji: "📝" },
    { label: "平均答對率", value: `${avgAccuracy}%`, sub: "全國平均 72%", emoji: "🎯" },
    { label: "活躍學生數", value: "21", sub: "共 24 位學生", emoji: "👥" },
    { label: "完成試卷數", value: "7", sub: "本週", emoji: "✅" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--color-brown)", marginBottom: "0.25rem" }}>
            📊 班級分析
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
            1年3班 · 24位學生
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "0.625rem",
            border: "1.5px solid var(--color-cream-deep)",
            background: "white",
            color: "var(--color-brown)",
            fontSize: "0.875rem",
            fontWeight: 600,
            cursor: "pointer",
            outline: "none",
          }}
        >
          {TIME_RANGES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: "white", borderRadius: "1rem", padding: "1.25rem", boxShadow: "var(--shadow-card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", fontWeight: 600, marginBottom: "0.25rem" }}>{s.label}</div>
                <div style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--color-primary)", lineHeight: 1, marginBottom: "0.25rem" }}>{s.value}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>{s.sub}</div>
              </div>
              <div className="icon-bubble">{s.emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        {/* Daily questions bar chart */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "0.25rem" }}>
            答題趨勢
          </h3>
          <p style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginBottom: "1.25rem" }}>
            每日做題數量（近 7 天）
          </p>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end", height: "8rem" }}>
            {DAILY_STATS.map((d) => (
              <div
                key={d.date}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.375rem",
                  height: "100%",
                  justifyContent: "flex-end",
                }}
              >
                <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--color-primary)" }}>{d.questions}</span>
                <div
                  style={{
                    width: "100%",
                    background: "linear-gradient(180deg, var(--color-primary), var(--color-amber))",
                    borderRadius: "0.375rem 0.375rem 0 0",
                    height: `${(d.questions / maxQuestions) * 100}%`,
                    minHeight: "4px",
                    transition: "height 0.5s ease",
                  }}
                />
                <span style={{ fontSize: "0.65rem", color: "var(--color-brown-muted)" }}>{d.date}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--color-cream-deep)" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
              高峰：91 題 (4/25)
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--color-brown-mid)", fontWeight: 600 }}>
              均每日 {Math.round(totalQuestions / 7)} 題
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--color-primary)", fontWeight: 700 }}>
              合計 {totalQuestions} 題
            </span>
          </div>
        </div>

        {/* Accuracy line chart */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "0.25rem" }}>
            答對率變化
          </h3>
          <p style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginBottom: "1.25rem" }}>
            7日答對率趨勢（%）
          </p>
          <div style={{ position: "relative", height: "8rem" }}>
            <svg width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="none">
              {/* Grid lines */}
              {[60, 70, 80, 90].map((y) => (
                <line
                  key={y}
                  x1={0}
                  y1={120 - (y - 60) * 1.5}
                  x2={280}
                  y2={120 - (y - 60) * 1.5}
                  stroke="#F5EFE8"
                  strokeWidth={1}
                />
              ))}
              {/* Line */}
              <polyline
                points={DAILY_STATS.map((d, i) => `${(i / (DAILY_STATS.length - 1)) * 260 + 10},${120 - (d.accuracy - 60) * 1.5}`).join(" ")}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Dots */}
              {DAILY_STATS.map((d, i) => (
                <circle
                  key={i}
                  cx={(i / (DAILY_STATS.length - 1)) * 260 + 10}
                  cy={120 - (d.accuracy - 60) * 1.5}
                  r={4}
                  fill="white"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                />
              ))}
            </svg>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.75rem" }}>
            {DAILY_STATS.map((d) => (
              <span key={d.date} style={{ fontSize: "0.65rem", color: "var(--color-brown-muted)", textAlign: "center" }}>{d.date}</span>
            ))}
          </div>
          <div style={{ marginTop: "0.75rem", padding: "0.625rem", borderRadius: "0.5rem", background: "var(--color-cream-warm)", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>
            🤖 AI 分析：本週答對率穩步上升，方程式章節明顯進步，建議繼續加強比例單元。
          </div>
        </div>
      </div>

      {/* Chapter mastery */}
      <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)", marginBottom: "1.5rem" }}>
        <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1.25rem" }}>
          章節掌握度
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {CHAPTERS.map((ch) => (
            <div key={ch.name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.375rem" }}>
                <span style={{ fontSize: "0.85rem", color: "var(--color-brown)", fontWeight: 500 }}>{ch.name}</span>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{ fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>嘗試 {Math.round(ch.accuracy * 2.5)} 次</span>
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

      {/* Student bubbles + time dist */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Student accuracy bubbles */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1.25rem" }}>
            學生答對率分布
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", justifyContent: "center", minHeight: "8rem", alignContent: "center" }}>
            {STUDENTS.map((s) => {
              const color =
                s.accuracy >= 80
                  ? "var(--color-sage-dark)"
                  : s.accuracy >= 65
                  ? "var(--color-amber)"
                  : "#EF4444";
              const size = 2.5 + (s.accuracy / 100) * 1;
              return (
                <div
                  key={s.id}
                  title={`${s.name}: ${s.accuracy}%`}
                  style={{
                    width: `${size}rem`,
                    height: `${size}rem`,
                    borderRadius: "50%",
                    background: color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    color: "white",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "transform 0.15s",
                    boxShadow: `0 4px 12px ${color}50`,
                  }}
                >
                  <div>{s.name.slice(0, 1)}</div>
                  <div>{s.accuracy}%</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
            {[
              { color: "var(--color-sage-dark)", label: "≥80%" },
              { color: "var(--color-amber)", label: "65–79%" },
              { color: "#EF4444", label: "<65%" },
            ].map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                <div style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", background: l.color }} />
                <span style={{ fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Time distribution */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1.25rem" }}>
            答題用時分布
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {TIME_DIST.map((t) => (
              <div key={t.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-brown)", fontWeight: 500 }}>{t.label}</span>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-primary)" }}>{t.count} 次</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(t.count / MAX_TIME) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "1rem", padding: "0.625rem", borderRadius: "0.5rem", background: "var(--color-cream-warm)", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>
            🤖 多數學生在 1–2 分鐘內完成答題，表示試題難度適中。建議可以適度提高難題比例。
          </div>
        </div>
      </div>
    </div>
  );
}
