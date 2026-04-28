"use client";

import { useState } from "react";
import Link from "next/link";
import { PARENT_CHILD } from "@/lib/mockData";

const CHILDREN = [
  { id: "s001", name: "王小明" },
  { id: "s002", name: "王小華" },
];

const NOTIF_OPTIONS = [
  { id: "weekly", label: "每週學習報告", desc: "每週一早上 8:00 發送", checked: true },
  { id: "paper", label: "完成試卷時", desc: "學生繳交試卷立即通知", checked: true },
  { id: "streak", label: "連續未做題提醒", desc: "連續 3 天未練習時提醒", checked: false },
  { id: "announce", label: "補習班公告", desc: "補習班重要通知", checked: true },
];

const BAR_MAX = Math.max(...PARENT_CHILD.weeklyBar.map((d) => d.count));

export default function ParentPage() {
  const [activeChild, setActiveChild] = useState("s001");
  const [notifChecked, setNotifChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIF_OPTIONS.map((n) => [n.id, n.checked]))
  );

  const child = PARENT_CHILD;

  const stats = [
    { label: "本週做題", value: `${child.weeklyQuestions}`, sub: "題目", emoji: "📚" },
    { label: "答對率", value: `${child.accuracy}%`, sub: "班平均 75%", emoji: "🎯" },
    { label: "連續天數", value: `${child.streak}`, sub: "天持續學習", emoji: "🔥" },
    { label: "班級排名", value: `#${child.rank}`, sub: `本週進步 ${child.rankChange} 名`, emoji: "🏆" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.375rem" }}>
            👨‍👩‍👧 早安，王先生！
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem" }}>
            孩子的學習狀況 · 2026年4月28日
          </p>
        </div>
        <Link href="/parent/bind" style={{ fontSize: "0.875rem", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: "0.375rem" }}>
          + 綁定其他孩子
        </Link>
      </div>

      {/* Child tabs */}
      <div style={{ display: "flex", gap: "0.625rem", marginBottom: "1.5rem" }}>
        {CHILDREN.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveChild(c.id)}
            style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "0.75rem",
              border: "1.5px solid",
              borderColor: activeChild === c.id ? "var(--color-primary)" : "var(--color-cream-deep)",
              background: activeChild === c.id ? "var(--color-cream-orange)" : "white",
              color: activeChild === c.id ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
              fontWeight: activeChild === c.id ? 700 : 500,
              cursor: "pointer",
              fontSize: "0.875rem",
              transition: "all 0.15s",
            }}
          >
            🎓 {c.name}
          </button>
        ))}
      </div>

      {/* Child summary card */}
      <div
        style={{
          background: "white",
          borderRadius: "1.25rem",
          padding: "1.5rem",
          boxShadow: "var(--shadow-card)",
          display: "flex",
          gap: "1.5rem",
          alignItems: "center",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "4rem",
            height: "4rem",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 900,
            fontSize: "1.5rem",
            flexShrink: 0,
          }}
        >
          {child.name[1]}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 900, fontSize: "1.1rem", color: "var(--color-brown)" }}>{child.name}</div>
          <div style={{ color: "var(--color-brown-muted)", fontSize: "0.875rem" }}>
            {child.school} · {child.grade} · {child.class}
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link
            href={`/parent/children/${child.id}`}
            style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "0.625rem",
              background: "var(--color-cream-orange)",
              color: "var(--color-primary-dark)",
              fontWeight: 700,
              fontSize: "0.875rem",
              textDecoration: "none",
            }}
          >
            看完整報告 →
          </Link>
          <div
            style={{
              padding: "0.5rem 0.875rem",
              borderRadius: "0.625rem",
              background: child.lineConnected ? "#D1FAE5" : "#FEE2E2",
              color: child.lineConnected ? "#065F46" : "#DC2626",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            LINE {child.lineConnected ? "✓ 已綁定" : "未綁定"}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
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

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        {/* Teacher comment */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "0.75rem" }}>
            老師評語
          </h3>
          <div
            style={{
              padding: "1rem",
              borderRadius: "0.75rem",
              background: "var(--color-cream-warm)",
              borderLeft: "3px solid var(--color-primary)",
              marginBottom: "0.75rem",
            }}
          >
            <p style={{ color: "var(--color-brown)", fontSize: "0.875rem", lineHeight: 1.8 }}>
              {child.teacherComment}
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
            <span>👩‍🏫 {child.commentTeacher}</span>
            <span>{child.commentDate}</span>
          </div>
        </div>

        {/* Weak chapters */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            弱點章節
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {child.weakChapters.map((ch) => (
              <div key={ch.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--color-brown)", fontWeight: 500 }}>{ch.name}</span>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: ch.accuracy < 60 ? "#DC2626" : "var(--color-amber)" }}>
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
          </div>
        </div>
      </div>

      {/* 7-day trend + recent papers */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
        {/* Bar chart */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1.25rem" }}>
            7日做題趨勢
          </h3>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end", height: "7rem" }}>
            {child.weeklyBar.map((d) => (
              <div
                key={d.day}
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
                <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--color-primary)" }}>
                  {d.count > 0 ? d.count : ""}
                </span>
                <div
                  style={{
                    width: "100%",
                    background: d.count > 0 ? "linear-gradient(180deg, var(--color-primary), var(--color-amber))" : "var(--color-cream-deep)",
                    borderRadius: "0.375rem 0.375rem 0 0",
                    height: BAR_MAX > 0 ? `${(d.count / BAR_MAX) * 100}%` : "4px",
                    minHeight: "4px",
                    transition: "height 0.5s ease",
                  }}
                />
                <span style={{ fontSize: "0.65rem", color: "var(--color-brown-muted)" }}>{d.day}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "0.75rem", padding: "0.625rem", borderRadius: "0.5rem", background: "var(--color-cream-warm)", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>
            🤖 本週學習習慣穩定，週末適度休息屬正常，建議保持平日每天 8-12 題的步調。
          </div>
        </div>

        {/* Recent papers */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            最近完成試卷
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {child.recentPapers.map((p) => (
              <div
                key={p.name}
                style={{
                  padding: "0.875rem",
                  borderRadius: "0.75rem",
                  background: "var(--color-cream-warm)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, color: "var(--color-brown)", fontSize: "0.875rem", marginBottom: "0.25rem" }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                    {p.date} · 用時 {p.time}
                  </div>
                </div>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: "1.1rem",
                    color: p.score >= 85 ? "var(--color-sage-deep)" : p.score >= 70 ? "var(--color-amber)" : "#EF4444",
                  }}
                >
                  {p.score}分
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LINE notifications */}
      <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "var(--shadow-card)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem" }}>LINE 通知設定</h3>
            <p style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>下次週報推送：2026/05/04 週一 08:00</p>
          </div>
          <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
            📨 發送測試訊息
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
          {NOTIF_OPTIONS.map((n) => (
            <label
              key={n.id}
              style={{
                display: "flex",
                gap: "0.875rem",
                alignItems: "flex-start",
                padding: "0.875rem",
                borderRadius: "0.75rem",
                background: notifChecked[n.id] ? "var(--color-cream-orange)" : "var(--color-cream-warm)",
                cursor: "pointer",
                transition: "background 0.15s",
              }}
            >
              <input
                type="checkbox"
                checked={notifChecked[n.id]}
                onChange={() => setNotifChecked((prev) => ({ ...prev, [n.id]: !prev[n.id] }))}
                style={{ accentColor: "var(--color-primary)", width: "1rem", height: "1rem", marginTop: "0.125rem" }}
              />
              <div>
                <div style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.875rem" }}>{n.label}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginTop: "0.125rem" }}>{n.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
