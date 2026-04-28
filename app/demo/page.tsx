"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import { useRole } from "@/lib/roleContext";
import { ROLES } from "@/lib/mockData";

const ROLE_CARDS = [
  {
    id: "org_owner" as const,
    label: "補習班主",
    emoji: "🏫",
    badge: "✨ 推薦先看",
    stat: "節省 80% 出題時間",
    features: ["AI 智能組卷", "班級掌握度熱圖", "LINE 週報管理"],
    href: "/teacher",
  },
  {
    id: "teacher" as const,
    label: "老師",
    emoji: "👩‍🏫",
    badge: null,
    stat: "讓教學更精準有效",
    features: ["一鍵組卷", "學生弱點分析", "批次推播通知"],
    href: "/teacher",
  },
  {
    id: "student" as const,
    label: "學生",
    emoji: "🎓",
    badge: null,
    stat: "答對率平均提升 23%",
    features: ["AI 助教解題", "自由練習", "錯題本複習"],
    href: "/me",
  },
  {
    id: "parent" as const,
    label: "家長",
    emoji: "👨‍👩‍👧",
    badge: null,
    stat: "即時掌握孩子學習動態",
    features: ["每週學習報告", "答對率趨勢", "老師評語"],
    href: "/parent",
  },
];

const TOUR_STEPS = [
  { num: "01", emoji: "🏫", title: "從補習班主視角出發", desc: "先看智能組卷如何在 30 秒生成試卷", href: "/teacher", role: "org_owner" as const },
  { num: "02", emoji: "🎓", title: "切換到學生視角", desc: "體驗學生如何作答與查看弱點", href: "/me", role: "student" as const },
  { num: "03", emoji: "👨‍👩‍👧", title: "切換到家長視角", desc: "看家長如何收到即時學習週報", href: "/parent", role: "parent" as const },
];

const QUICK_LINKS = [
  { emoji: "✨", title: "AI 智能組卷", desc: "30 秒生成客製試卷", href: "/teacher/compose", role: "org_owner" as const },
  { emoji: "📊", title: "班級掌握度熱圖", desc: "哪個章節全班最弱一眼看出", href: "/teacher/analytics", role: "org_owner" as const },
  { emoji: "🤖", title: "AI 助教", desc: "學生即時獲得解題說明", href: "/me/ai-tutor", role: "student" as const },
  { emoji: "📬", title: "家長 LINE 週報", desc: "每週自動推播學習報告", href: "/parent", role: "parent" as const },
];

export default function DemoPage() {
  const { setRole } = useRole();
  const router = useRouter();

  const handleEnter = (roleId: typeof ROLES[0]["id"], href: string) => {
    setRole(roleId);
    router.push(href);
  };

  return (
    <main>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", color: "var(--color-brown-mid)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500, marginBottom: "2rem" }}>
          ← 回首頁
        </Link>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div className="tag tag-orange" style={{ marginBottom: "1rem" }}>🎬 60 秒 Demo 導覽</div>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}
          >
            選擇你的角色，立即體驗
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "1rem", maxWidth: "32rem", margin: "0 auto" }}>
            所有資料皆為 Demo 示範，點擊進入即可自由探索所有功能
          </p>
        </div>

        {/* Role Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.25rem",
            marginBottom: "4rem",
          }}
        >
          {ROLE_CARDS.map((card) => (
            <div
              key={card.id}
              style={{
                background: "white",
                borderRadius: "1.25rem",
                padding: "2rem",
                boxShadow: "var(--shadow-card)",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                position: "relative",
                border: card.badge ? "2px solid var(--color-primary-light)" : "2px solid transparent",
              }}
            >
              {card.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: "-0.75rem",
                    left: "1.5rem",
                    padding: "0.25rem 0.875rem",
                    borderRadius: "999px",
                    background: "var(--color-primary)",
                    color: "white",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                  }}
                >
                  {card.badge}
                </div>
              )}
              <div
                style={{
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "50%",
                  background: "var(--color-cream-deep)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.75rem",
                }}
              >
                {card.emoji}
              </div>
              <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1.1rem" }}>
                {card.label}
              </h3>
              <div style={{ color: "var(--color-primary)", fontWeight: 700, fontSize: "0.9rem" }}>
                {card.stat}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                {card.features.map((f) => (
                  <li key={f} style={{ fontSize: "0.85rem", color: "var(--color-brown-mid)" }}>
                    ✓ {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleEnter(card.id, card.href)}
                className="btn-primary"
                style={{ marginTop: "auto", justifyContent: "center", width: "100%" }}
              >
                立即進入 →
              </button>
            </div>
          ))}
        </div>

        {/* Suggested tour */}
        <div style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontWeight: 900, fontSize: "1.35rem", color: "var(--color-brown)", textAlign: "center", marginBottom: "2rem" }}>
            建議導覽動線
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {TOUR_STEPS.map((step) => (
              <div
                key={step.num}
                style={{
                  background: "white",
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  boxShadow: "var(--shadow-card)",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "2.25rem",
                    height: "2.25rem",
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {step.num}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "0.375rem" }}>
                    {step.emoji} {step.title}
                  </h3>
                  <p style={{ color: "var(--color-brown-mid)", fontSize: "0.8rem", lineHeight: 1.6, marginBottom: "0.875rem" }}>
                    {step.desc}
                  </p>
                  <button
                    onClick={() => handleEnter(step.role, step.href)}
                    style={{
                      padding: "0.375rem 0.875rem",
                      borderRadius: "0.5rem",
                      background: "var(--color-cream-orange)",
                      color: "var(--color-primary-dark)",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    進入 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontWeight: 900, fontSize: "1.35rem", color: "var(--color-brown)", textAlign: "center", marginBottom: "2rem" }}>
            重點功能快速入口
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
            {QUICK_LINKS.map((link) => (
              <button
                key={link.title}
                onClick={() => handleEnter(link.role, link.href)}
                style={{
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                  padding: "1.25rem",
                  background: "white",
                  borderRadius: "1rem",
                  boxShadow: "var(--shadow-card)",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                }}
              >
                <div className="icon-bubble">{link.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.9rem" }}>
                    {link.title}
                  </div>
                  <div style={{ color: "var(--color-brown-muted)", fontSize: "0.8rem" }}>
                    {link.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", padding: "2rem", background: "var(--color-cream-warm)", borderRadius: "1.25rem" }}>
          <p style={{ color: "var(--color-brown-mid)", marginBottom: "1rem" }}>
            覺得不錯？申請共創夥伴，免費使用 3 個月！
          </p>
          <Link href="/about" className="btn-primary">
            申請共創夥伴 →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
