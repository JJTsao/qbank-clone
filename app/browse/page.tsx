"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { QUESTIONS, GRADE_OPTIONS, SUBJECT_OPTIONS, DIFFICULTY_OPTIONS, CHAPTERS } from "@/lib/mockData";

const SORT_OPTIONS = ["最新", "難度：易→難", "難度：難→易"];

const DIFFICULTY_COLOR: Record<string, string> = {
  易: "tag-sage",
  中: "tag-amber",
  難: "tag-coral",
};

export default function BrowsePage() {
  const [grade, setGrade] = useState("全部");
  const [subject, setSubject] = useState("全部");
  const [difficulty, setDifficulty] = useState("全部");
  const [chapter, setChapter] = useState("全部");
  const [sort, setSort] = useState("最新");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    let result = QUESTIONS.filter((q) => {
      if (grade !== "全部" && !q.grade.includes(grade.replace("全部", ""))) {
        if (grade !== "全部" && q.grade !== grade) return false;
      }
      if (subject !== "全部" && q.subject !== subject) return false;
      if (difficulty !== "全部" && q.difficulty !== difficulty) return false;
      if (chapter !== "全部" && q.chapter !== chapter) return false;
      return true;
    });

    if (sort === "難度：易→難") {
      const order = { 易: 0, 中: 1, 難: 2 };
      result = [...result].sort((a, b) => order[a.difficulty] - order[b.difficulty]);
    } else if (sort === "難度：難→易") {
      const order = { 易: 0, 中: 1, 難: 2 };
      result = [...result].sort((a, b) => order[b.difficulty] - order[a.difficulty]);
    }

    return result;
  }, [grade, subject, difficulty, chapter, sort]);

  const allChapters = ["全部", ...CHAPTERS.map((c) => c.name)];

  return (
    <main>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "0.375rem",
            }}
          >
            📚 題庫瀏覽
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem" }}>
            共收錄 <strong style={{ color: "var(--color-primary)" }}>48,320+</strong> 道題目，依年級、科目、難度篩選
          </p>
        </div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
          {/* Sidebar filter */}
          <aside
            style={{
              width: "14rem",
              flexShrink: 0,
              background: "white",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              boxShadow: "var(--shadow-card)",
              position: "sticky",
              top: "5rem",
            }}
          >
            <h3
              style={{
                fontWeight: 800,
                color: "var(--color-brown)",
                marginBottom: "1.25rem",
                fontSize: "0.9rem",
                letterSpacing: "0.03em",
              }}
            >
              篩選條件
            </h3>

            {/* Grade */}
            <FilterGroup
              label="年級"
              options={GRADE_OPTIONS}
              value={grade}
              onChange={setGrade}
            />

            {/* Subject */}
            <FilterGroup
              label="科目"
              options={SUBJECT_OPTIONS}
              value={subject}
              onChange={setSubject}
            />

            {/* Difficulty */}
            <FilterGroup
              label="難度"
              options={DIFFICULTY_OPTIONS}
              value={difficulty}
              onChange={setDifficulty}
            />

            {/* Chapter */}
            <div style={{ marginBottom: "1.25rem" }}>
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "var(--color-brown-muted)",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                章節
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                {allChapters.map((c) => (
                  <button
                    key={c}
                    onClick={() => setChapter(c)}
                    style={{
                      padding: "0.25rem 0.625rem",
                      borderRadius: "0.5rem",
                      border: "none",
                      background: chapter === c ? "var(--color-cream-orange)" : "var(--color-cream-deep)",
                      color: chapter === c ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
                      fontSize: "0.75rem",
                      fontWeight: chapter === c ? 700 : 500,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => {
                setGrade("全部");
                setSubject("全部");
                setDifficulty("全部");
                setChapter("全部");
              }}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "0.625rem",
                border: "1.5px solid var(--color-cream-deep)",
                background: "transparent",
                color: "var(--color-brown-mid)",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              清除篩選
            </button>
          </aside>

          {/* Question list */}
          <div style={{ flex: 1 }}>
            {/* Sort bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.25rem",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <span style={{ fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>
                顯示 <strong style={{ color: "var(--color-brown)" }}>{filtered.length}</strong> 道題目
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  padding: "0.375rem 0.75rem",
                  borderRadius: "0.625rem",
                  border: "1.5px solid var(--color-cream-deep)",
                  background: "white",
                  color: "var(--color-brown)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {filtered.slice(0, visibleCount).map((q) => (
                <Link
                  key={q.id}
                  href={`/q/${q.id}`}
                  style={{
                    display: "block",
                    textDecoration: "none",
                    background: "white",
                    borderRadius: "1rem",
                    padding: "1.25rem 1.5rem",
                    boxShadow: "var(--shadow-card)",
                    transition: "all 0.2s ease",
                    borderLeft: "4px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "var(--color-primary)";
                    (e.currentTarget as HTMLElement).style.transform = "translateX(3px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                    (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                  }}
                >
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                    <span className="tag tag-blue">{q.grade}</span>
                    <span className="tag tag-orange">{q.subject}</span>
                    <span className={`tag ${DIFFICULTY_COLOR[q.difficulty]}`}>{q.difficulty}</span>
                    <span
                      style={{
                        marginLeft: "auto",
                        fontSize: "0.75rem",
                        color: "var(--color-brown-muted)",
                        alignSelf: "center",
                      }}
                    >
                      {q.chapter}
                    </span>
                  </div>
                  <p
                    style={{
                      color: "var(--color-brown)",
                      fontWeight: 500,
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {q.content}
                  </p>
                  <div style={{ marginTop: "0.625rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                    查看詳情 →
                  </div>
                </Link>
              ))}

              {filtered.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "4rem 2rem",
                    color: "var(--color-brown-muted)",
                    background: "white",
                    borderRadius: "1rem",
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
                  <p>找不到符合條件的題目，試試調整篩選條件</p>
                </div>
              )}
            </div>

            {/* Load more */}
            {visibleCount < filtered.length && (
              <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <button
                  onClick={() => setVisibleCount((v) => v + 6)}
                  className="btn-secondary"
                >
                  載入更多 ({filtered.length - visibleCount} 道)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <div
        style={{
          fontSize: "0.75rem",
          fontWeight: 700,
          color: "var(--color-brown-muted)",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: "0.5rem",
        }}
      >
        {label}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              padding: "0.25rem 0.625rem",
              borderRadius: "0.5rem",
              border: "none",
              background: value === opt ? "var(--color-cream-orange)" : "var(--color-cream-deep)",
              color: value === opt ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
              fontSize: "0.8rem",
              fontWeight: value === opt ? 700 : 500,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
