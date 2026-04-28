import Link from "next/link";
import Footer from "@/components/Footer";

const STEPS = [
  { emoji: "📸", title: "拍照或上傳", desc: "支援手機拍照、PDF 上傳，多頁試卷一次搞定" },
  { emoji: "🤖", title: "AI 自動處理", desc: "辨識題目、分類科目章節、驗證答案，約 30 秒完成" },
  { emoji: "📬", title: "收到結果", desc: "Email 或 LINE 傳送結果，題目自動入庫可隨時使用" },
];

export default function ScanPage() {
  return (
    <main>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Back */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            color: "var(--color-brown-mid)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 500,
            marginBottom: "2rem",
          }}
        >
          ← 回首頁
        </Link>

        {/* Hero */}
        <div
          style={{
            textAlign: "center",
            padding: "3rem 2rem 4rem",
            background: "linear-gradient(160deg, var(--color-cream) 0%, var(--color-cream-deep) 100%)",
            borderRadius: "1.5rem",
            marginBottom: "3rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-4rem",
              right: "-4rem",
              width: "16rem",
              height: "16rem",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              display: "inline-block",
              padding: "0.375rem 1rem",
              borderRadius: "999px",
              background: "var(--color-cream-orange)",
              color: "var(--color-primary-dark)",
              fontSize: "0.8rem",
              fontWeight: 700,
              marginBottom: "1.5rem",
            }}
          >
            🆓 完全免費，不需要註冊
          </div>

          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "1.25rem",
              lineHeight: 1.2,
            }}
          >
            AI 掃試卷入題庫
          </h1>

          <p
            style={{
              color: "var(--color-brown-mid)",
              fontSize: "1.1rem",
              lineHeight: 1.8,
              maxWidth: "34rem",
              margin: "0 auto 2rem",
            }}
          >
            <strong style={{ color: "var(--color-primary-dark)" }}>30 秒</strong>內將紙本試卷變成數位題目，
            自動辨識、分類、入庫，支援手機拍照與多頁上傳。
          </p>

          {/* Upload area */}
          <div
            style={{
              border: "2.5px dashed var(--color-primary-light)",
              borderRadius: "1.25rem",
              padding: "3rem 2rem",
              background: "rgba(255,255,255,0.6)",
              cursor: "pointer",
              maxWidth: "32rem",
              margin: "0 auto 1.5rem",
              transition: "all 0.2s ease",
            }}
          >
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>📤</div>
            <p style={{ fontWeight: 700, color: "var(--color-brown)", marginBottom: "0.5rem", fontSize: "1.05rem" }}>
              點擊或拖曳上傳試卷
            </p>
            <p style={{ color: "var(--color-brown-muted)", fontSize: "0.85rem" }}>
              支援 JPG、PNG、PDF，單次最多 20 頁
            </p>
          </div>

          <button
            className="btn-primary"
            style={{ fontSize: "1.1rem", padding: "0.875rem 2.5rem" }}
          >
            📸 開始掃描試卷
          </button>

          <p style={{ marginTop: "1rem", color: "var(--color-brown-muted)", fontSize: "0.8rem" }}>
            支援手機相機直接拍照 · 桌面上傳 PDF · 多頁試卷
          </p>
        </div>

        {/* Steps */}
        <div style={{ marginBottom: "3rem" }}>
          <h2
            style={{
              fontWeight: 900,
              fontSize: "1.25rem",
              color: "var(--color-brown)",
              textAlign: "center",
              marginBottom: "2rem",
            }}
          >
            三步驟完成入庫
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                style={{
                  background: "white",
                  borderRadius: "1rem",
                  padding: "1.75rem",
                  boxShadow: "var(--shadow-card)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    width: "1.5rem",
                    height: "1.5rem",
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    color: "white",
                    fontSize: "0.7rem",
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ fontSize: "2.25rem", marginBottom: "1rem" }}>{step.emoji}</div>
                <h3 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.5rem", fontSize: "1rem" }}>
                  {step.title}
                </h3>
                <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Promo */}
        <div
          style={{
            background: "linear-gradient(135deg, var(--color-cream-orange) 0%, var(--color-cream-deep) 100%)",
            borderRadius: "1.25rem",
            padding: "2rem",
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ fontSize: "2.5rem" }}>🏫</div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.375rem" }}>
              補習班專屬進階功能
            </h3>
            <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem", lineHeight: 1.7 }}>
              批量掃卷、自動分班整理、學生作答分析 — 申請共創夥伴方案免費體驗。
            </p>
          </div>
          <Link href="/about" className="btn-primary" style={{ flexShrink: 0 }}>
            看共創夥伴方案 →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
