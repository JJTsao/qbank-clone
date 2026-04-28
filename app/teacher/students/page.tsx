"use client";

import { useState } from "react";
import { STUDENTS } from "@/lib/mockData";

const PARENT_INFO = [
  { studentId: "s001", parentName: "王大明", phone: "0912-345-678", lineConnected: true, lastNotify: "2026-04-27" },
  { studentId: "s002", parentName: "陳媽媽", phone: "0923-456-789", lineConnected: true, lastNotify: "2026-04-26" },
  { studentId: "s003", parentName: "李爸爸", phone: "0934-567-890", lineConnected: false, lastNotify: "-" },
  { studentId: "s004", parentName: "張媽媽", phone: "0945-678-901", lineConnected: true, lastNotify: "2026-04-25" },
  { studentId: "s005", parentName: "林爸爸", phone: "0956-789-012", lineConnected: false, lastNotify: "-" },
  { studentId: "s006", parentName: "黃媽媽", phone: "0967-890-123", lineConnected: true, lastNotify: "2026-04-23" },
];

export default function StudentsPage() {
  const [activeTab, setActiveTab] = useState<"students" | "parents">("students");
  const [search, setSearch] = useState("");

  const filteredStudents = STUDENTS.filter(s => s.name.includes(search));

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.75rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
            👥 學生與家長
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
            管理班級學生資訊及家長聯絡方式
          </p>
        </div>
        <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
          ➕ 新增學生
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { label: "班級人數", value: STUDENTS.length, unit: "人", color: "var(--color-primary)" },
          { label: "LINE 綁定", value: PARENT_INFO.filter(p => p.lineConnected).length, unit: "位家長", color: "#06B6D4" },
          { label: "平均答對率", value: Math.round(STUDENTS.reduce((sum, s) => sum + s.accuracy, 0) / STUDENTS.length), unit: "%", color: "var(--color-sage-deep)" },
          { label: "班級平均積分", value: Math.round(STUDENTS.reduce((sum, s) => sum + s.score, 0) / STUDENTS.length), unit: "分", color: "var(--color-amber)" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "1.25rem 1.5rem" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 900, color: s.color }}>{s.value}<span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-brown-muted)", marginLeft: "0.25rem" }}>{s.unit}</span></div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs + Search */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {[{ id: "students", label: "學生列表" }, { id: "parents", label: "家長聯絡" }].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as typeof activeTab)} style={{
              padding: "0.5rem 1.25rem", borderRadius: "0.625rem", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "0.875rem",
              background: activeTab === tab.id ? "var(--color-primary)" : "var(--color-cream-deep)",
              color: activeTab === tab.id ? "white" : "var(--color-brown-mid)",
            }}>
              {tab.label}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜尋學生姓名…"
          style={{
            padding: "0.5rem 1rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)",
            fontSize: "0.875rem", outline: "none", background: "var(--color-cream-warm)", color: "var(--color-brown)",
          }}
        />
      </div>

      {/* Student Table */}
      {activeTab === "students" && (
        <div className="card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--color-cream-deep)", background: "var(--color-cream-warm)" }}>
                {["排名", "姓名", "學校 / 班級", "積分", "答對率", "連續天數", "總練習題", "操作"].map((h) => (
                  <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s, i) => (
                <tr key={s.id} style={{ borderBottom: i < filteredStudents.length - 1 ? "1px solid var(--color-cream-deep)" : "none" }}>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <div style={{ width: "1.75rem", height: "1.75rem", borderRadius: "50%", background: s.rank <= 3 ? "var(--color-primary)" : "var(--color-cream-deep)", color: s.rank <= 3 ? "white" : "var(--color-brown-muted)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 800 }}>
                      {s.rank}
                    </div>
                  </td>
                  <td style={{ padding: "0.875rem 1rem", fontWeight: 700, color: "var(--color-brown)" }}>{s.name}</td>
                  <td style={{ padding: "0.875rem 1rem", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>{s.school} · {s.class}</td>
                  <td style={{ padding: "0.875rem 1rem", fontWeight: 700, color: "var(--color-primary)" }}>{s.score.toLocaleString()}</td>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <span style={{ fontWeight: 700, color: s.accuracy >= 85 ? "var(--color-sage-deep)" : s.accuracy >= 75 ? "var(--color-amber)" : "var(--color-coral)" }}>
                      {s.accuracy}%
                    </span>
                  </td>
                  <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>🔥 {s.streak} 天</td>
                  <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>{s.totalQuestions} 題</td>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <button style={{ padding: "0.25rem 0.75rem", borderRadius: "0.375rem", background: "var(--color-cream-deep)", fontSize: "0.75rem", color: "var(--color-brown-mid)", border: "none", cursor: "pointer", fontWeight: 600 }}>
                      詳情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Parent Table */}
      {activeTab === "parents" && (
        <div className="card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--color-cream-deep)", background: "var(--color-cream-warm)" }}>
                {["學生", "家長姓名", "聯絡電話", "LINE 狀態", "最後推播", "操作"].map((h) => (
                  <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PARENT_INFO.map((p, i) => {
                const student = STUDENTS.find(s => s.id === p.studentId);
                return (
                  <tr key={p.studentId} style={{ borderBottom: i < PARENT_INFO.length - 1 ? "1px solid var(--color-cream-deep)" : "none" }}>
                    <td style={{ padding: "0.875rem 1rem", fontWeight: 700, color: "var(--color-brown)" }}>{student?.name}</td>
                    <td style={{ padding: "0.875rem 1rem", color: "var(--color-brown-mid)" }}>{p.parentName}</td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem", color: "var(--color-brown-mid)", fontFamily: "monospace" }}>{p.phone}</td>
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.25rem 0.75rem", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700, background: p.lineConnected ? "#D1FAE5" : "var(--color-cream-deep)", color: p.lineConnected ? "#065F46" : "var(--color-brown-muted)" }}>
                        {p.lineConnected ? "✓ 已綁定" : "未綁定"}
                      </span>
                    </td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{p.lastNotify}</td>
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <button style={{ padding: "0.25rem 0.75rem", borderRadius: "0.375rem", background: p.lineConnected ? "#DBEAFE" : "var(--color-cream-deep)", fontSize: "0.75rem", color: p.lineConnected ? "#1E40AF" : "var(--color-brown-muted)", border: "none", cursor: "pointer", fontWeight: 600 }}>
                        {p.lineConnected ? "📨 推播" : "📩 邀請"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
