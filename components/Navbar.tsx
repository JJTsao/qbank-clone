"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useRole } from "@/lib/roleContext";
import { ROLES } from "@/lib/mockData";

const NAV_LINKS = [
  { href: "/", label: "首頁" },
  { href: "/browse", label: "題庫" },
  { href: "/search", label: "搜尋" },
  { href: "/scan", label: "掃試卷" },
  { href: "/about", label: "方案" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, roleLabel, roleEmoji } = useRole();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifCount] = useState(3);

  const handleRoleSwitch = (newRole: typeof ROLES[0]) => {
    setRole(newRole.id);
    setDropdownOpen(false);
    router.push(newRole.path);
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255, 251, 245, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(249, 115, 22, 0.12)",
        boxShadow: "0 1px 12px rgba(61, 43, 31, 0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>📚</span>
          <span
            style={{
              fontWeight: 900,
              fontSize: "1.1rem",
              color: "var(--color-primary-dark)",
              letterSpacing: "-0.02em",
            }}
          >
            題庫王
          </span>
        </Link>

        {/* Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "0.375rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "0.9rem",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
                  background: isActive ? "var(--color-cream-orange)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.15s ease",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {/* Notification */}
          <button
            style={{
              position: "relative",
              width: "2.25rem",
              height: "2.25rem",
              borderRadius: "50%",
              border: "none",
              background: "var(--color-cream-deep)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1rem",
            }}
          >
            🔔
            {notifCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  width: "1rem",
                  height: "1rem",
                  borderRadius: "50%",
                  background: "var(--color-coral)",
                  color: "white",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {notifCount}
              </span>
            )}
          </button>

          {/* Role switcher */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.375rem 0.875rem",
                borderRadius: "0.75rem",
                border: "1.5px solid var(--color-primary-light)",
                background: "white",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "var(--color-brown)",
                transition: "all 0.15s ease",
              }}
            >
              <span>{roleEmoji}</span>
              <span style={{ maxWidth: "5rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {roleLabel}
              </span>
              <span style={{ fontSize: "0.65rem", color: "var(--color-brown-muted)" }}>
                {dropdownOpen ? "▲" : "▼"}
              </span>
            </button>

            {dropdownOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 0.5rem)",
                  right: 0,
                  minWidth: "12rem",
                  background: "white",
                  borderRadius: "1rem",
                  boxShadow: "0 8px 32px rgba(61, 43, 31, 0.12)",
                  border: "1px solid rgba(249, 115, 22, 0.1)",
                  overflow: "hidden",
                  zIndex: 100,
                }}
              >
                <div
                  style={{
                    padding: "0.5rem 1rem",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "var(--color-brown-muted)",
                    letterSpacing: "0.05em",
                    borderBottom: "1px solid var(--color-cream-deep)",
                  }}
                >
                  切換 Demo 角色
                </div>
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleRoleSwitch(r)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.625rem 1rem",
                      border: "none",
                      background: role === r.id ? "var(--color-cream-orange)" : "transparent",
                      cursor: "pointer",
                      fontSize: "0.875rem",
                      fontWeight: role === r.id ? 700 : 500,
                      color: role === r.id ? "var(--color-primary-dark)" : "var(--color-brown)",
                      textAlign: "left",
                      transition: "background 0.1s ease",
                    }}
                  >
                    <span style={{ fontSize: "1.1rem" }}>{r.emoji}</span>
                    {r.label}
                    {role === r.id && (
                      <span style={{ marginLeft: "auto", color: "var(--color-primary)" }}>✓</span>
                    )}
                  </button>
                ))}
                <div style={{ borderTop: "1px solid var(--color-cream-deep)", padding: "0.5rem" }}>
                  <Link
                    href="/demo"
                    onClick={() => setDropdownOpen(false)}
                    style={{
                      display: "block",
                      textAlign: "center",
                      padding: "0.5rem",
                      borderRadius: "0.5rem",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--color-primary)",
                      textDecoration: "none",
                      background: "var(--color-cream-warm)",
                    }}
                  >
                    🎬 Demo 導覽頁面
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
