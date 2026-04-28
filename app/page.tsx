import Link from "next/link";
import Footer from "@/components/Footer";
import { STATS_OVERVIEW } from "@/lib/mockData";

const PAIN_POINTS = [
  {
    emoji: "😓",
    title: "出題備考耗掉 4 小時",
    desc: "老師手動剪貼、翻找舊卷，一份試卷往往要花掉大半個下午。",
    loss: "每週損失 8–16 小時教學時間",
  },
  {
    emoji: "🤔",
    title: "學生掌握度全憑印象",
    desc: "哪個章節最弱？哪道題全班都錯？老師只能靠直覺猜測。",
    loss: "補強方向模糊，事倍功半",
  },
  {
    emoji: "😟",
    title: "家長不知道孩子學了什麼",
    desc: "每週補課費數千元，家長卻只能問「今天學得怎樣？」",
    loss: "家長信任流失，續班率下滑",
  },
];

const STEPS = [
  { num: "01", emoji: "📸", title: "上傳試卷入庫", desc: "拍照或上傳 PDF，AI 自動辨識題目並分類入庫，支援手寫與印刷體。" },
  { num: "02", emoji: "🎯", title: "選章節一鍵組卷", desc: "依年級、科目、難度智能抽題，30 秒生成一份量身訂做的試卷。" },
  { num: "03", emoji: "📊", title: "做題後台 + 家長 LINE", desc: "學生答題即時回饋，班級熱圖一目瞭然，週報自動推播給家長。" },
];

const STATS = [
  { num: "48,320+", label: "收錄題目數", sub: "持續擴充中" },
  { num: "98.2%", label: "AI 驗證一致率", sub: "業界領先精準度" },
  { num: "6", label: "涵蓋年級", sub: "小六至國一" },
  { num: "9", label: "科目數", sub: "數、英、自、社..." },
];

const BENEFITS = [
  {
    emoji: "👩‍🏫",
    role: "補習班主／老師",
    stat: "節省 80% 出題時間",
    desc: "AI 智能組卷 + 班級掌握度熱圖，讓教學更精準，更有效率。",
    cta: "進入老師後台",
    href: "/teacher",
  },
  {
    emoji: "🎓",
    role: "學生",
    stat: "答對率提升 23%",
    desc: "針對弱點精準練習，AI 助教即時解題，錯題本自動整理。",
    cta: "進入學習後台",
    href: "/me",
  },
  {
    emoji: "👨‍👩‍👧",
    role: "家長",
    stat: "每週學習報告直送",
    desc: "不用問孩子「今天學了什麼」，LINE 週報讓你掌握每一天。",
    cta: "進入家長後台",
    href: "/parent",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section
        style={{
          background: "linear-gradient(160deg, var(--color-cream) 0%, var(--color-cream-warm) 60%, var(--color-cream-deep) 100%)",
          padding: "5rem 1.5rem 6rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            top: "-8rem",
            right: "-8rem",
            width: "32rem",
            height: "32rem",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-6rem",
            left: "-4rem",
            width: "24rem",
            height: "24rem",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative" }}>
          {/* Logo */}
          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                width: "5rem",
                height: "5rem",
                borderRadius: "1.25rem",
                background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                boxShadow: "0 8px 24px rgba(249,115,22,0.3)",
              }}
            >
              📚
            </div>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--color-primary)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              🌟 限定 5 間補習班共創夥伴招募中
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(1rem, 3vw, 1.25rem)",
              fontWeight: 700,
              color: "var(--color-brown-mid)",
              marginBottom: "1rem",
              letterSpacing: "0.05em",
            }}
          >
            題庫王 QBank
          </h2>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              lineHeight: 1.2,
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            讓老師從出題苦海中
            <br />
            <span style={{ color: "var(--color-primary)" }}>徹底解脫</span>
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "var(--color-brown-mid)",
              maxWidth: "36rem",
              margin: "0 auto 2.5rem",
              lineHeight: 1.8,
            }}
          >
            AI 智能組卷、精準弱點分析、家長 LINE 週報自動推播。
            <br />
            一套工具，讓補習班教學效率提升 3 倍。
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/scan" className="btn-primary" style={{ fontSize: "1.05rem", padding: "0.875rem 2rem" }}>
              📸 免費掃試卷
            </Link>
            <Link href="/demo" className="btn-secondary" style={{ fontSize: "1.05rem", padding: "0.875rem 2rem" }}>
              🎬 看完整 Demo
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "2rem",
              justifyContent: "center",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            {["✅ 免註冊直接使用", "📱 手機桌機均支援", "🆓 基礎功能永久免費"].map((item) => (
              <span
                key={item}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "var(--color-brown-mid)",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pain Points ── */}
      <section
        style={{
          background: "var(--color-cream-warm)",
          padding: "5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 900,
                color: "var(--color-brown)",
                marginBottom: "0.75rem",
              }}
            >
              老師每天面對的三大痛點
            </h2>
            <p style={{ color: "var(--color-brown-mid)", fontSize: "1rem" }}>
              這些你是否也有同感？
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {PAIN_POINTS.map((pt) => (
              <div
                key={pt.title}
                className="card"
                style={{
                  padding: "2rem",
                  transition: "all 0.25s ease",
                }}
              >
                <div className="icon-bubble" style={{ marginBottom: "1.25rem", fontSize: "1.75rem", width: "3.5rem", height: "3.5rem" }}>
                  {pt.emoji}
                </div>
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: "1.05rem",
                    color: "var(--color-brown)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {pt.title}
                </h3>
                <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                  {pt.desc}
                </p>
                <div
                  style={{
                    padding: "0.5rem 0.875rem",
                    borderRadius: "0.5rem",
                    background: "#FEE2E2",
                    color: "#DC2626",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "inline-block",
                  }}
                >
                  💸 {pt.loss}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Steps ── */}
      <section style={{ background: "var(--color-cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 900,
                color: "var(--color-brown)",
                marginBottom: "0.75rem",
              }}
            >
              三步驟解決所有問題
            </h2>
            <p style={{ color: "var(--color-brown-mid)" }}>從今天開始，教學工作從此不同</p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                style={{
                  position: "relative",
                  padding: "2rem",
                  borderRadius: "1.25rem",
                  background: i === 1 ? "linear-gradient(135deg, var(--color-primary), var(--color-amber))" : "white",
                  boxShadow: i === 1 ? "0 8px 32px rgba(249,115,22,0.25)" : "var(--shadow-card)",
                  color: i === 1 ? "white" : "inherit",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 900,
                    letterSpacing: "0.1em",
                    color: i === 1 ? "rgba(255,255,255,0.7)" : "var(--color-primary)",
                    marginBottom: "1rem",
                  }}
                >
                  STEP {step.num}
                </div>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{step.emoji}</div>
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    marginBottom: "0.75rem",
                    color: i === 1 ? "white" : "var(--color-brown)",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                    color: i === 1 ? "rgba(255,255,255,0.85)" : "var(--color-brown-mid)",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/scan" className="btn-primary">
              📸 立即開始掃試卷
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        style={{
          background: "var(--color-brown)",
          padding: "5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 900,
                color: "white",
                marginBottom: "0.75rem",
              }}
            >
              數字說話
            </h2>
            <p style={{ color: "var(--color-brown-muted)" }}>持續成長的題庫生態系</p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                style={{
                  textAlign: "center",
                  padding: "2rem 1rem",
                  borderRadius: "1.25rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(249,115,22,0.15)",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(2rem, 4vw, 2.75rem)",
                    fontWeight: 900,
                    color: "var(--color-primary-light)",
                    lineHeight: 1,
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.num}
                </div>
                <div style={{ fontWeight: 700, color: "white", fontSize: "0.95rem", marginBottom: "0.25rem" }}>
                  {stat.label}
                </div>
                <div style={{ color: "var(--color-brown-muted)", fontSize: "0.8rem" }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section style={{ background: "var(--color-cream-deep)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 900,
                color: "var(--color-brown)",
                marginBottom: "0.75rem",
              }}
            >
              三方同時受益
            </h2>
            <p style={{ color: "var(--color-brown-mid)" }}>老師、學生、家長，每個人都有專屬的使用體驗</p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {BENEFITS.map((b) => (
              <Link
                key={b.role}
                href={b.href}
                style={{
                  display: "block",
                  textDecoration: "none",
                  background: "white",
                  borderRadius: "1.25rem",
                  padding: "2rem",
                  boxShadow: "var(--shadow-card)",
                  transition: "all 0.25s ease",
                  borderBottom: "3px solid var(--color-primary-light)",
                }}
              >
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
                    marginBottom: "1.25rem",
                  }}
                >
                  {b.emoji}
                </div>
                <h3 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.5rem", fontSize: "1rem" }}>
                  {b.role}
                </h3>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: "1.15rem",
                    color: "var(--color-primary)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {b.stat}
                </div>
                <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  {b.desc}
                </p>
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                  }}
                >
                  {b.cta} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 50%, var(--color-amber) 100%)",
          padding: "5rem 1.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div
            style={{
              display: "inline-block",
              padding: "0.375rem 1rem",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.2)",
              color: "white",
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.05em",
              marginBottom: "1.5rem",
            }}
          >
            🌟 限定 5 間共創夥伴
          </div>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontWeight: 900,
              color: "white",
              marginBottom: "1.25rem",
              lineHeight: 1.2,
            }}
          >
            現在申請，免費使用 3 個月
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.5rem", fontSize: "1rem", lineHeight: 1.8 }}>
            我們正在尋找 5 間願意共同打磨產品的補習班。
            作為共創夥伴，您將享有：
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "0 auto 2rem",
              maxWidth: "28rem",
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {["✓ 前 3 個月完全免費使用全功能", "✓ 優先取得新功能搶先體驗", "✓ 未來鎖定 Pro 方案終身優惠價格"].map((item) => (
              <li key={item} style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600, fontSize: "0.95rem" }}>
                {item}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.875rem 2rem",
                borderRadius: "0.75rem",
                background: "white",
                color: "var(--color-primary-dark)",
                fontWeight: 800,
                textDecoration: "none",
                fontSize: "1rem",
                transition: "all 0.2s ease",
              }}
            >
              申請共創夥伴
            </Link>
          </div>
          <p style={{ color: "rgba(255,255,255,0.6)", marginTop: "1.25rem", fontSize: "0.8rem" }}>
            或加 LINE @qbank 直接詢問
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
