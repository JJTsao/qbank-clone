"use client";

import { useState } from "react";

const PLAN_FEATURES = [
  "無限題庫存取（48,000+ 題）",
  "AI 智能組卷",
  "LINE 家長推播",
  "班級分析報表",
  "照片掃描匯題",
  "多老師帳號（最多 5 位）",
];

export default function BillingPage() {
  const [invoiceTab, setInvoiceTab] = useState<"company" | "personal">("company");
  const [schoolName, setSchoolName] = useState("大安學習中心");
  const [contactName, setContactName] = useState("林美珠");
  const [contactEmail, setContactEmail] = useState("lmz@daan-school.tw");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "860px" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          ⚙️ 補習班設定
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          管理補習班資訊、方案與帳務
        </p>
      </div>

      {/* Current Plan */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem", background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.75)", fontWeight: 600, marginBottom: "0.375rem" }}>
              目前方案
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "white", marginBottom: "0.25rem" }}>
              🏆 Pro 專業版
            </div>
            <div style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.85)" }}>
              NT$3,980 / 月 · 到期日：2026-07-27
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.75)", marginBottom: "0.5rem" }}>下次扣款</div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "white" }}>2026-05-27</div>
            <button style={{ marginTop: "0.75rem", padding: "0.375rem 1rem", borderRadius: "0.5rem", background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "white", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer" }}>
              升級方案
            </button>
          </div>
        </div>
      </div>

      {/* Plan Features */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1rem" }}>方案內容</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem" }}>
          {PLAN_FEATURES.map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>
              <span style={{ color: "var(--color-sage-deep)", fontWeight: 700 }}>✓</span>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* School Info */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1.25rem" }}>補習班資訊</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {[
            { label: "補習班名稱", value: schoolName, setter: setSchoolName },
            { label: "聯絡人姓名", value: contactName, setter: setContactName },
          ].map((field) => (
            <div key={field.label}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>
                {field.label}
              </label>
              <input
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                style={{
                  width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem",
                  border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem",
                  background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
                }}
              />
            </div>
          ))}
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>
              聯絡 Email
            </label>
            <input
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              style={{
                width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem",
                border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem",
                background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* Invoice */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1rem" }}>發票設定</h2>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
          {[{ id: "company", label: "公司用發票" }, { id: "personal", label: "個人發票" }].map((tab) => (
            <button key={tab.id} onClick={() => setInvoiceTab(tab.id as typeof invoiceTab)} style={{
              padding: "0.375rem 1rem", borderRadius: "0.5rem", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "0.8rem",
              background: invoiceTab === tab.id ? "var(--color-primary)" : "var(--color-cream-deep)",
              color: invoiceTab === tab.id ? "white" : "var(--color-brown-mid)",
            }}>{tab.label}</button>
          ))}
        </div>
        {invoiceTab === "company" ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>公司名稱</label>
              <input defaultValue="大安學習中心有限公司" style={{ width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>統一編號</label>
              <input defaultValue="12345678" style={{ width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none" }} />
            </div>
          </div>
        ) : (
          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>手機載具號碼</label>
            <input placeholder="/ABC+DEF" style={{ padding: "0.5rem 0.875rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none", width: "200px" }} />
          </div>
        )}
      </div>

      {saved && (
        <div style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "#D1FAE5", color: "#065F46", fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
          ✅ 設定已儲存！
        </div>
      )}

      <button onClick={handleSave} className="btn-primary">
        💾 儲存設定
      </button>
    </div>
  );
}
