"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

const PLANS = [
  {
    badge: "🌟 限定 5 間",
    name: "共創夥伴",
    price: "NT$0",
    period: "前 3 個月",
    highlight: true,
    desc: "與我們一起打磨產品，享受完整功能免費體驗",
    features: [
      "✓ 全功能無限使用 3 個月",
      "✓ AI 智能組卷 · 無限次數",
      "✓ 班級掌握度熱圖",
      "✓ 學生 + 家長帳號",
      "✓ LINE 週報自動推播",
      "✓ 專屬客服 1 對 1 協助",
      "✓ 未來鎖定優惠終身價",
    ],
    cta: "申請共創夥伴",
    ctaHref: "line://ti/p/~qbank_demo",
    ctaStyle: "primary",
  },
  {
    badge: "前 20 家終身鎖價",
    name: "Pro 補習班版",
    price: "NT$3,980",
    period: "/ 月",
    highlight: false,
    desc: "適合規模成長中的補習班，AI 全方位輔助",
    features: [
      "✓ AI 智能組卷 · 無限次數",
      "✓ 多班級管理",
      "✓ 班級分析 + 弱點熱圖",
      "✓ LINE 週報推播",
      "✓ PDF 試卷下載",
      "✓ 學生 + 家長帳號",
    ],
    cta: "預約 Demo",
    ctaHref: "mailto:hello@qbank.tw?subject=預約Demo",
    ctaStyle: "secondary",
  },
  {
    badge: "大型補習班",
    name: "Enterprise",
    price: "客製報價",
    period: "",
    highlight: false,
    desc: "多分校、API 串接、白標客製化方案",
    features: [
      "✓ 所有 Pro 功能",
      "✓ 多分校統一管理",
      "✓ API / LMS 串接",
      "✓ 白標品牌客製",
      "✓ SLA 服務保證",
      "✓ 專屬客戶成功經理",
    ],
    cta: "聯絡我們",
    ctaHref: "mailto:hello@qbank.tw?subject=Enterprise詢問",
    ctaStyle: "secondary",
  },
];

const CONTACTS = [
  { emoji: "💬", title: "LINE 加好友", info: "@qbank", link: "line://ti/p/@qbank", cta: "立即加入 →" },
  { emoji: "✉️", title: "Email", info: "hello@qbank.tw", link: "mailto:hello@qbank.tw", cta: "寄信給我們 →" },
  { emoji: "📞", title: "電話", info: "02-1234-5678", link: "tel:0212345678", cta: "撥打電話 →" },
];

const FAQS = [
  {
    q: "共創夥伴結束後如何計費？",
    a: "3 個月共創期結束後，您可以選擇轉為 Pro 方案（目前定價 NT$3,980/月），且作為共創夥伴將鎖定此優惠價格終身不漲。如不續用，所有資料可匯出，不會有任何強迫消費。",
  },
  {
    q: "學生需要下載 App 嗎？",
    a: "不需要！題庫王完全基於網頁，手機直接打開瀏覽器即可使用。家長端的通知功能透過 LINE 推播，不需要安裝任何額外應用程式。",
  },
  {
    q: "掃描的試卷辨識準確嗎？",
    a: "我們的 AI 辨識準確率達 98.2%，支援印刷體與工整手寫體。每道題目都會經過人工智能二次驗證，如有辨識錯誤可在後台一鍵修正。",
  },
  {
    q: "現有的題庫資料能匯入嗎？",
    a: "支援！可透過 Excel/CSV 批量匯入題目，也支援直接掃描現有紙本試卷。我們也有人工協助服務，可以幫您整理舊有題庫資料。",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", color: "var(--color-brown-mid)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500, marginBottom: "2rem" }}>
          ← 回首頁
        </Link>

        {/* Hero */}
        <div style={{ textAlign: "center", padding: "3rem 1rem", marginBottom: "3rem" }}>
          <div className="tag tag-orange" style={{ marginBottom: "1rem", fontSize: "0.85rem" }}>
            🌟 限定 5 間補習班共創夥伴招募中
          </div>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}
          >
            選擇適合你的方案
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "1rem", maxWidth: "32rem", margin: "0 auto" }}>
            從免費共創到企業客製，每種規模的補習班都有對應的方案
          </p>
        </div>

        {/* Plans */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
            marginBottom: "5rem",
            alignItems: "start",
          }}
        >
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: plan.highlight
                  ? "linear-gradient(160deg, var(--color-primary-dark) 0%, var(--color-primary) 60%, var(--color-amber) 100%)"
                  : "white",
                borderRadius: "1.25rem",
                padding: "2rem",
                boxShadow: plan.highlight ? "0 16px 48px rgba(249,115,22,0.3)" : "var(--shadow-card)",
                color: plan.highlight ? "white" : "inherit",
                transform: plan.highlight ? "scale(1.02)" : "none",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "999px",
                  background: plan.highlight ? "rgba(255,255,255,0.2)" : "var(--color-cream-orange)",
                  color: plan.highlight ? "white" : "var(--color-primary-dark)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  marginBottom: "1.25rem",
                }}
              >
                {plan.badge}
              </div>
              <h3
                style={{
                  fontWeight: 900,
                  fontSize: "1.25rem",
                  color: plan.highlight ? "white" : "var(--color-brown)",
                  marginBottom: "0.5rem",
                }}
              >
                {plan.name}
              </h3>
              <div style={{ marginBottom: "0.75rem" }}>
                <span
                  style={{
                    fontSize: "2.25rem",
                    fontWeight: 900,
                    color: plan.highlight ? "white" : "var(--color-primary)",
                  }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span style={{ color: plan.highlight ? "rgba(255,255,255,0.7)" : "var(--color-brown-muted)", fontSize: "0.9rem" }}>
                    {plan.period}
                  </span>
                )}
              </div>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: plan.highlight ? "rgba(255,255,255,0.8)" : "var(--color-brown-mid)",
                  lineHeight: 1.7,
                  marginBottom: "1.5rem",
                }}
              >
                {plan.desc}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {plan.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      fontSize: "0.875rem",
                      color: plan.highlight ? "rgba(255,255,255,0.9)" : "var(--color-brown-mid)",
                      fontWeight: 500,
                    }}
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.ctaHref}
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "0.875rem",
                  borderRadius: "0.75rem",
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  background: plan.highlight ? "white" : "var(--color-primary)",
                  color: plan.highlight ? "var(--color-primary-dark)" : "white",
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Contacts */}
        <div style={{ marginBottom: "5rem" }}>
          <h2 style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--color-brown)", textAlign: "center", marginBottom: "2rem" }}>
            隨時聯繫我們
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
            {CONTACTS.map((c) => (
              <a
                key={c.title}
                href={c.link}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  padding: "1.75rem",
                  background: "white",
                  borderRadius: "1rem",
                  boxShadow: "var(--shadow-card)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  borderBottom: "3px solid var(--color-cream-deep)",
                }}
              >
                <div className="icon-bubble" style={{ fontSize: "1.5rem" }}>{c.emoji}</div>
                <div>
                  <div style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "0.25rem" }}>{c.title}</div>
                  <div style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem" }}>{c.info}</div>
                </div>
                <div style={{ color: "var(--color-primary)", fontWeight: 700, fontSize: "0.875rem", marginTop: "auto" }}>
                  {c.cta}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Mail trial */}
        <div
          style={{
            background: "var(--color-cream-deep)",
            borderRadius: "1.5rem",
            padding: "2.5rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "center",
            marginBottom: "5rem",
          }}
        >
          <div>
            <h2 style={{ fontWeight: 900, fontSize: "1.35rem", color: "var(--color-brown)", marginBottom: "0.75rem" }}>
              📮 寄試卷給我們試看看
            </h2>
            <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              不確定效果如何？把你手邊的試卷掃描寄給我們，我們幫你處理後回傳結果，完全免費。
            </p>
            <a
              href="mailto:hello@qbank.tw?subject=試卷掃描試用&body=你好，我想試試看掃描試卷功能，附上試卷圖片如下："
              className="btn-primary"
            >
              📧 寄試卷給我們
            </a>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              "✓ 24 小時內回傳辨識結果",
              "✓ 附上 AI 分類與章節對應",
              "✓ 說明哪些題目可入庫使用",
              "✓ 完全免費，無任何義務",
            ].map((item) => (
              <li key={item} style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem", fontWeight: 500 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--color-brown)", textAlign: "center", marginBottom: "2rem" }}>
            常見問題
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  borderRadius: "1rem",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.25rem 1.5rem",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "1rem",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "var(--color-brown)", fontSize: "0.95rem" }}>
                    {faq.q}
                  </span>
                  <span
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "0.875rem",
                      flexShrink: 0,
                      transition: "transform 0.2s",
                      transform: openFaq === i ? "rotate(180deg)" : "none",
                    }}
                  >
                    ▼
                  </span>
                </button>
                {openFaq === i && (
                  <div
                    style={{
                      padding: "0 1.5rem 1.25rem",
                      color: "var(--color-brown-mid)",
                      fontSize: "0.9rem",
                      lineHeight: 1.8,
                      borderTop: "1px solid var(--color-cream-deep)",
                      paddingTop: "1rem",
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
