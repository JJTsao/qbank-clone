"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/lib/roleContext";

type SidebarLink = { href: string; emoji: string; label: string };

const TEACHER_LINKS: SidebarLink[] = [
  { href: "/teacher", emoji: "🏠", label: "首頁" },
  { href: "/teacher/compose", emoji: "✨", label: "智能組卷" },
  { href: "/teacher/library", emoji: "📚", label: "題庫管理" },
  { href: "/teacher/students", emoji: "👥", label: "學生與家長" },
  { href: "/teacher/analytics", emoji: "📊", label: "班級分析" },
  { href: "/teacher/notify", emoji: "💬", label: "LINE 推播" },
  { href: "/org/billing", emoji: "⚙️", label: "補習班設定" },
];

const STUDENT_LINKS: SidebarLink[] = [
  { href: "/me", emoji: "🏠", label: "首頁" },
  { href: "/me/ai-tutor", emoji: "🤖", label: "AI 助教" },
  { href: "/me/practice", emoji: "🎯", label: "自由練習" },
  { href: "/me/papers", emoji: "📝", label: "我的試卷" },
  { href: "/me/wrongbook", emoji: "❌", label: "錯題本" },
  { href: "/me/profile", emoji: "👤", label: "個人資料" },
];

const PARENT_LINKS: SidebarLink[] = [
  { href: "/parent", emoji: "🏠", label: "首頁" },
  { href: "/parent/bind", emoji: "🔗", label: "綁定孩子" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { role, roleLabel, roleEmoji } = useRole();

  const links =
    role === "teacher" || role === "org_owner"
      ? TEACHER_LINKS
      : role === "student"
      ? STUDENT_LINKS
      : role === "parent"
      ? PARENT_LINKS
      : [];

  if (links.length === 0) return null;

  return (
    <aside
      style={{
        width: "15rem",
        flexShrink: 0,
        background: "white",
        borderRight: "1px solid rgba(249, 115, 22, 0.1)",
        height: "calc(100vh - 4rem)",
        position: "sticky",
        top: "4rem",
        overflow: "auto",
        padding: "1.5rem 1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.25rem",
      }}
    >
      {/* Role badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.625rem",
          padding: "0.75rem 1rem",
          borderRadius: "0.75rem",
          background: "var(--color-cream-orange)",
          marginBottom: "0.75rem",
        }}
      >
        <span style={{ fontSize: "1.3rem" }}>{roleEmoji}</span>
        <div>
          <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", fontWeight: 500 }}>
            目前角色
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--color-brown)" }}>
            {roleLabel}
          </div>
        </div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: "0.125rem" }}>
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`sidebar-link${isActive ? " active" : ""}`}
            >
              <span style={{ fontSize: "1.1rem", width: "1.5rem", textAlign: "center" }}>
                {link.emoji}
              </span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom links */}
      <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid var(--color-cream-deep)" }}>
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem",
            borderRadius: "0.5rem",
            color: "var(--color-brown-muted)",
            textDecoration: "none",
            fontSize: "0.8rem",
            fontWeight: 500,
          }}
        >
          ← 回首頁
        </Link>
      </div>
    </aside>
  );
}
