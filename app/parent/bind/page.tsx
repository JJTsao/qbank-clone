"use client";

import { useState } from "react";

const BOUND_CHILDREN = [
  { id: "s001", name: "王小明", school: "大安國中", grade: "國一", class: "1年3班", lineConnected: true },
];

export default function BindPage() {
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"input" | "confirm" | "done">("input");
  const [foundChild] = useState({ name: "王小二", school: "大安國中", grade: "國一", class: "1年3班" });

  function handleSearch() {
    if (code.trim().length >= 6) setStep("confirm");
  }

  function handleBind() {
    setStep("done");
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "640px" }}>
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          🔗 綁定孩子
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          輸入孩子的綁定碼，即可查看學習狀況
        </p>
      </div>

      {/* Already bound */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1rem" }}>
          已綁定的孩子
        </h2>
        {BOUND_CHILDREN.map((child) => (
          <div key={child.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem", borderRadius: "0.75rem", background: "var(--color-cream-warm)" }}>
            <div style={{ display: "flex", gap: "0.875rem", alignItems: "center" }}>
              <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
                🎓
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--color-brown)" }}>{child.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{child.school} · {child.class}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.625rem", alignItems: "center" }}>
              {child.lineConnected && (
                <span style={{ padding: "0.25rem 0.625rem", borderRadius: "999px", background: "#D1FAE5", fontSize: "0.75rem", fontWeight: 700, color: "#065F46" }}>
                  LINE ✓
                </span>
              )}
              <button style={{ padding: "0.25rem 0.75rem", borderRadius: "0.375rem", background: "#FEE2E2", fontSize: "0.75rem", color: "#DC2626", border: "none", cursor: "pointer", fontWeight: 600 }}>
                解除綁定
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bind new */}
      <div className="card" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "0.5rem" }}>
          綁定新孩子
        </h2>
        <p style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginBottom: "1.25rem" }}>
          請向老師或孩子取得 6 位數的綁定碼
        </p>

        {step === "done" ? (
          <div style={{ padding: "1.5rem", borderRadius: "0.875rem", background: "#D1FAE5", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎉</div>
            <div style={{ fontWeight: 800, color: "#065F46", fontSize: "1.1rem", marginBottom: "0.25rem" }}>綁定成功！</div>
            <div style={{ fontSize: "0.875rem", color: "#059669" }}>現在可以在首頁查看孩子的學習狀況</div>
          </div>
        ) : step === "confirm" ? (
          <div>
            <div style={{ padding: "1.25rem", borderRadius: "0.875rem", background: "var(--color-cream-warm)", marginBottom: "1.25rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-muted)", marginBottom: "0.5rem" }}>找到以下學生：</div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>🎓</div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--color-brown)" }}>{foundChild.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{foundChild.school} · {foundChild.class}</div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button onClick={() => setStep("input")} className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}>
                重新輸入
              </button>
              <button onClick={handleBind} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                確認綁定
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.5rem" }}>
                綁定碼
              </label>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 8))}
                  placeholder="例如：AB1234"
                  style={{
                    flex: 1, padding: "0.625rem 0.875rem", borderRadius: "0.625rem",
                    border: "1.5px solid var(--color-cream-deep)", fontSize: "1rem",
                    background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
                    fontFamily: "monospace", letterSpacing: "0.1em", fontWeight: 700,
                  }}
                />
                <button onClick={handleSearch} disabled={code.length < 6} className="btn-primary" style={{ opacity: code.length >= 6 ? 1 : 0.4 }}>
                  搜尋
                </button>
              </div>
            </div>

            {/* How to get code */}
            <div style={{ padding: "1rem", borderRadius: "0.75rem", background: "var(--color-cream-orange)", fontSize: "0.8rem", color: "var(--color-brown-mid)", lineHeight: 1.7 }}>
              💡 如何取得綁定碼？<br />
              1. 請孩子登入 QBank，前往「個人資料」頁面<br />
              2. 找到「家長綁定碼」並將其分享給你<br />
              3. 或請老師從班級管理頁面產生綁定邀請
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
