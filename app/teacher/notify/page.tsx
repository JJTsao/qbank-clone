"use client";

import { useState } from "react";
import { STUDENTS } from "@/lib/mockData";

const NOTIFY_HISTORY = [
  { id: 1, type: "成績通知", target: "全班", content: "王小明本週答對率達88%，表現優異！", time: "2026-04-27 18:30", status: "已送達", count: 4 },
  { id: 2, type: "作業提醒", target: "全班", content: "提醒：明天有小考，請複習第3章比例單元。", time: "2026-04-26 20:00", status: "已送達", count: 4 },
  { id: 3, type: "警示通知", target: "林宥廷 家長", content: "⚠️ 林宥廷在統計與機率的答對率僅45%，建議加強練習。", time: "2026-04-25 17:15", status: "已送達", count: 1 },
  { id: 4, type: "成績通知", target: "全班", content: "本週班級平均答對率82%，繼續加油！", time: "2026-04-22 19:00", status: "已送達", count: 4 },
];

const TEMPLATES = [
  { label: "成績通知", content: "本週{姓名}的答對率為{答對率}%，{表現評語}！" },
  { label: "作業提醒", content: "提醒：{日期}有{事件}，請準備{科目}相關內容。" },
  { label: "弱點警示", content: "⚠️ {姓名}在{章節}的答對率偏低（{答對率}%），建議加強練習。" },
  { label: "鼓勵訊息", content: "🌟 {姓名}最近進步很多，連續挑戰{天數}天，太棒了！" },
];

export default function NotifyPage() {
  const [target, setTarget] = useState("all");
  const [message, setMessage] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  const lineConnectedStudents = STUDENTS.slice(0, 4);

  function handleSend() {
    if (!message.trim()) return;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setMessage("");
  }

  function applyTemplate(i: number) {
    setSelectedTemplate(i);
    setMessage(TEMPLATES[i].content);
  }

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          💬 LINE 推播
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          透過 LINE 即時通知家長學生學習狀況
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { label: "已綁定家長", value: "4 位", color: "#06B6D4" },
          { label: "本月推播次數", value: "12 次", color: "var(--color-primary)" },
          { label: "平均到達率", value: "100%", color: "var(--color-sage-deep)" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "1.25rem 1.5rem" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 900, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Compose */}
        <div>
          <div className="card" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "1.25rem", fontSize: "1rem" }}>
              ✏️ 撰寫推播
            </h2>

            {/* Target */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.5rem" }}>
                推播對象
              </label>
              <select value={target} onChange={(e) => setTarget(e.target.value)} style={{
                width: "100%", padding: "0.5rem 0.75rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)",
                fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
              }}>
                <option value="all">全班家長（4位）</option>
                {lineConnectedStudents.map(s => (
                  <option key={s.id} value={s.id}>{s.name} 的家長</option>
                ))}
              </select>
            </div>

            {/* Templates */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.5rem" }}>
                快速範本
              </label>
              <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                {TEMPLATES.map((t, i) => (
                  <button key={i} onClick={() => applyTemplate(i)} style={{
                    padding: "0.3rem 0.75rem", borderRadius: "999px", border: "none", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600,
                    background: selectedTemplate === i ? "var(--color-primary)" : "var(--color-cream-deep)",
                    color: selectedTemplate === i ? "white" : "var(--color-brown-mid)",
                  }}>{t.label}</button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.5rem" }}>
                訊息內容
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="輸入推播訊息…"
                style={{
                  width: "100%", padding: "0.75rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)",
                  fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
                  resize: "vertical", fontFamily: "inherit", lineHeight: 1.7,
                }}
              />
              <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", marginTop: "0.375rem", textAlign: "right" }}>
                {message.length} 字
              </div>
            </div>

            {sent && (
              <div style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "#D1FAE5", color: "#065F46", fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
                ✅ 推播已成功送出！
              </div>
            )}

            <button onClick={handleSend} disabled={!message.trim()} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: message.trim() ? 1 : 0.5 }}>
              📨 發送推播
            </button>
          </div>
        </div>

        {/* History */}
        <div>
          <div className="card" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "1.25rem", fontSize: "1rem" }}>
              📋 推播紀錄
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {NOTIFY_HISTORY.map((n) => (
                <div key={n.id} style={{ padding: "1rem", borderRadius: "0.75rem", background: "var(--color-cream-warm)", border: "1px solid var(--color-cream-deep)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                      <span className="tag tag-orange" style={{ fontSize: "0.7rem" }}>{n.type}</span>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>→ {n.target}</span>
                    </div>
                    <span style={{ fontSize: "0.7rem", color: "var(--color-sage-deep)", fontWeight: 700 }}>✓ {n.status}</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "var(--color-brown)", lineHeight: 1.6, marginBottom: "0.375rem" }}>{n.content}</p>
                  <div style={{ fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>{n.time} · 送達 {n.count} 位</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
