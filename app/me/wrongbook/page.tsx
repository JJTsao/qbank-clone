"use client";

import { useState } from "react";
import Link from "next/link";
import { QUESTIONS } from "@/lib/mockData";

const WRONG_IDS = ["q002", "q006", "q008"];
const wrongQuestions = QUESTIONS.filter((q) => WRONG_IDS.includes(q.id));

const DIFF_COLOR: Record<string, string> = { 易: "tag-sage", 中: "tag-amber", 難: "tag-coral" };

export default function WrongBookPage() {
  const [filter, setFilter] = useState("全部");
  const subjects = ["全部", ...Array.from(new Set(wrongQuestions.map((q) => q.subject)))];
  const filtered = filter === "全部" ? wrongQuestions : wrongQuestions.filter((q) => q.subject === filter);

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.75rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
            ❌ 錯題本
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
            你答錯的題目，專心複習弱點
          </p>
        </div>
        <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
          🎯 練習所有錯題
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { label: "錯題總數", value: wrongQuestions.length, color: "var(--color-coral)" },
          { label: "涉及科目", value: new Set(wrongQuestions.map(q => q.subject)).size, color: "var(--color-amber)" },
          { label: "已複習", value: 1, color: "var(--color-sage-deep)" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "1.25rem 1.5rem" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 900, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: "flex", gap: "0.375rem", marginBottom: "1.25rem" }}>
        {subjects.map((s) => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: "0.375rem 0.875rem", borderRadius: "999px", border: "none", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600,
            background: filter === s ? "var(--color-coral)" : "var(--color-cream-deep)",
            color: filter === s ? "white" : "var(--color-brown-mid)",
          }}>{s}</button>
        ))}
      </div>

      {/* Questions */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {filtered.map((q) => (
          <div key={q.id} className="card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.875rem" }}>
              <span className="tag tag-blue">{q.grade}</span>
              <span className="tag tag-orange">{q.subject}</span>
              <span className={`tag ${DIFF_COLOR[q.difficulty]}`}>{q.difficulty}</span>
              <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", alignSelf: "center" }}>{q.chapter}</span>
            </div>
            <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--color-brown)", lineHeight: 1.7, marginBottom: "1rem" }}>
              {q.content}
            </p>

            {/* Wrong answer indicator */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1rem" }}>
              <div style={{ padding: "0.625rem 0.875rem", borderRadius: "0.625rem", background: "#FEE2E2", border: "1.5px solid #F87171" }}>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#991B1B", marginBottom: "0.25rem" }}>❌ 我的答案</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#DC2626" }}>
                  {q.options.find(o => o[0] !== q.answer)?.slice(0, 1) ?? "A"}. 錯誤選項
                </div>
              </div>
              <div style={{ padding: "0.625rem 0.875rem", borderRadius: "0.625rem", background: "#D1FAE5", border: "1.5px solid var(--color-sage-dark)" }}>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#065F46", marginBottom: "0.25rem" }}>✅ 正確答案</div>
                <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#059669" }}>
                  {q.answer}. {q.options.find(o => o[0] === q.answer)?.slice(3)}
                </div>
              </div>
            </div>

            <div style={{ padding: "0.875rem 1rem", borderRadius: "0.625rem", background: "var(--color-cream-orange)", fontSize: "0.8rem", color: "var(--color-brown-mid)", lineHeight: 1.7, marginBottom: "1rem" }}>
              🤖 {q.explanation}
            </div>

            <div style={{ display: "flex", gap: "0.625rem" }}>
              <Link href={`/q/${q.id}`} style={{ padding: "0.375rem 0.875rem", borderRadius: "0.5rem", background: "var(--color-cream-deep)", fontSize: "0.8rem", fontWeight: 600, color: "var(--color-brown-mid)", textDecoration: "none" }}>
                查看完整題目
              </Link>
              <button style={{ padding: "0.375rem 0.875rem", borderRadius: "0.5rem", background: "var(--color-primary)", fontSize: "0.8rem", fontWeight: 700, color: "white", border: "none", cursor: "pointer" }}>
                再做一次
              </button>
              <button style={{ padding: "0.375rem 0.875rem", borderRadius: "0.5rem", background: "var(--color-cream-deep)", fontSize: "0.8rem", fontWeight: 600, color: "var(--color-sage-deep)", border: "none", cursor: "pointer", marginLeft: "auto" }}>
                ✓ 標記已掌握
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ padding: "4rem", textAlign: "center", color: "var(--color-brown-muted)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
            <p>這個科目沒有錯題，繼續保持！</p>
          </div>
        )}
      </div>
    </div>
  );
}
