"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { QUESTIONS, GRADE_OPTIONS, SUBJECT_OPTIONS, DIFFICULTY_OPTIONS } from "@/lib/mockData";

export default function LibraryPage() {
  const [grade, setGrade] = useState("全部");
  const [subject, setSubject] = useState("全部");
  const [difficulty, setDifficulty] = useState("全部");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return QUESTIONS.filter((q) => {
      if (grade !== "全部" && q.grade !== grade) return false;
      if (subject !== "全部" && q.subject !== subject) return false;
      if (difficulty !== "全部" && q.difficulty !== difficulty) return false;
      if (search && !q.content.includes(search) && !q.chapter.includes(search)) return false;
      return true;
    });
  }, [grade, subject, difficulty, search]);

  const DIFF_COLOR: Record<string, string> = { 易: "tag-sage", 中: "tag-amber", 難: "tag-coral" };

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.75rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
            📚 題庫管理
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
            管理與審核所有題目，共 {QUESTIONS.length} 題
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Link href="/scan" className="btn-secondary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
            📷 掃描匯入
          </Link>
          <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
            ➕ 新增題目
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { label: "全部題目", value: QUESTIONS.length, color: "var(--color-primary)" },
          { label: "數學", value: QUESTIONS.filter(q => q.subject === "數學").length, color: "var(--color-amber)" },
          { label: "國文 / 英文", value: QUESTIONS.filter(q => ["國文","英文"].includes(q.subject)).length, color: "var(--color-coral)" },
          { label: "自然 / 社會", value: QUESTIONS.filter(q => ["自然","社會"].includes(q.subject)).length, color: "var(--color-sage-deep)" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "1.25rem 1.5rem" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 900, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: "1.25rem 1.5rem", marginBottom: "1.25rem" }}>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜尋題目內容或章節…"
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "0.625rem",
              border: "1.5px solid var(--color-cream-deep)",
              fontSize: "0.875rem",
              minWidth: "200px",
              outline: "none",
              background: "var(--color-cream-warm)",
              color: "var(--color-brown)",
            }}
          />
          <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
            {GRADE_OPTIONS.map((g) => (
              <button key={g} onClick={() => setGrade(g)} style={{
                padding: "0.375rem 0.875rem", borderRadius: "999px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", border: "none",
                background: grade === g ? "var(--color-primary)" : "var(--color-cream-deep)",
                color: grade === g ? "white" : "var(--color-brown-mid)",
              }}>{g}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.375rem" }}>
            {DIFFICULTY_OPTIONS.map((d) => (
              <button key={d} onClick={() => setDifficulty(d)} style={{
                padding: "0.375rem 0.875rem", borderRadius: "999px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", border: "none",
                background: difficulty === d ? "var(--color-primary)" : "var(--color-cream-deep)",
                color: difficulty === d ? "white" : "var(--color-brown-mid)",
              }}>{d}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--color-cream-deep)", background: "var(--color-cream-warm)" }}>
              {["題目", "年級", "科目", "章節", "難度", "建立日", "操作"].map((h) => (
                <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-muted)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((q, i) => (
              <tr key={q.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid var(--color-cream-deep)" : "none" }}>
                <td style={{ padding: "0.875rem 1rem", maxWidth: "280px" }}>
                  <Link href={`/q/${q.id}`} style={{ color: "var(--color-brown)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {q.content}
                  </Link>
                </td>
                <td style={{ padding: "0.875rem 1rem" }}><span className="tag tag-blue" style={{ fontSize: "0.75rem" }}>{q.grade}</span></td>
                <td style={{ padding: "0.875rem 1rem" }}><span className="tag tag-orange" style={{ fontSize: "0.75rem" }}>{q.subject}</span></td>
                <td style={{ padding: "0.875rem 1rem", fontSize: "0.8rem", color: "var(--color-brown-mid)" }}>{q.chapter}</td>
                <td style={{ padding: "0.875rem 1rem" }}><span className={`tag ${DIFF_COLOR[q.difficulty]}`} style={{ fontSize: "0.75rem" }}>{q.difficulty}</span></td>
                <td style={{ padding: "0.875rem 1rem", fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>{q.createdAt}</td>
                <td style={{ padding: "0.875rem 1rem" }}>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <Link href={`/q/${q.id}`} style={{ padding: "0.25rem 0.625rem", borderRadius: "0.375rem", background: "var(--color-cream-deep)", fontSize: "0.75rem", color: "var(--color-brown-mid)", textDecoration: "none", fontWeight: 600 }}>檢視</Link>
                    <button style={{ padding: "0.25rem 0.625rem", borderRadius: "0.375rem", background: "#FEE2E2", fontSize: "0.75rem", color: "#DC2626", border: "none", cursor: "pointer", fontWeight: 600 }}>刪除</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--color-brown-muted)", fontSize: "0.9rem" }}>
            沒有符合篩選條件的題目
          </div>
        )}
      </div>
    </div>
  );
}
