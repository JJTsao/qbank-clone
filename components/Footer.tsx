import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-brown)",
        color: "var(--color-cream)",
        padding: "3rem 1.5rem 2rem",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "2rem",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>📚</span>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: "1.2rem",
                  color: "var(--color-primary-light)",
                }}
              >
                題庫王
              </span>
            </div>
            <p
              style={{
                color: "var(--color-brown-muted)",
                fontSize: "0.875rem",
                lineHeight: 1.8,
                maxWidth: "20rem",
              }}
            >
              讓補習班老師從出題苦海中解脫，用 AI 智能組卷，讓學生精準練習，讓家長即時掌握學習動態。
            </p>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                gap: "0.75rem",
              }}
            >
              <a
                href="line://ti/p/~qbank_demo"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.375rem 0.875rem",
                  borderRadius: "0.5rem",
                  background: "#00B900",
                  color: "white",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                LINE 加好友
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: "var(--color-primary-light)",
                marginBottom: "1rem",
                textTransform: "uppercase",
              }}
            >
              功能
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { href: "/scan", label: "掃試卷" },
                { href: "/browse", label: "題庫瀏覽" },
                { href: "/search", label: "搜尋題目" },
                { href: "/demo", label: "Demo 導覽" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: "var(--color-brown-muted)",
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      transition: "color 0.15s",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: "var(--color-primary-light)",
                marginBottom: "1rem",
                textTransform: "uppercase",
              }}
            >
              聯絡
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li style={{ fontSize: "0.875rem", color: "var(--color-brown-muted)" }}>
                📍 台灣・台北
              </li>
              <li style={{ fontSize: "0.875rem", color: "var(--color-brown-muted)" }}>
                💬 LINE: @qbank
              </li>
              <li>
                <a
                  href="mailto:hello@qbank.tw"
                  style={{
                    color: "var(--color-brown-muted)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                  }}
                >
                  ✉️ hello@qbank.tw
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  style={{
                    color: "var(--color-primary-light)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                  }}
                >
                  申請共創夥伴 →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <p style={{ color: "var(--color-brown-muted)", fontSize: "0.8rem" }}>
            © 2026 題庫王 QBank. All rights reserved.
          </p>
          <p style={{ color: "var(--color-brown-muted)", fontSize: "0.8rem" }}>
            Made with ❤️ in Taipei
          </p>
        </div>
      </div>
    </footer>
  );
}
