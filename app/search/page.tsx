"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { QUESTIONS } from "@/lib/mockData";

const DIFFICULTY_COLOR: Record<string, string> = {
  易: "tag-sage",
  中: "tag-amber",
  難: "tag-coral",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return QUESTIONS.filter(
      (item) =>
        item.content.toLowerCase().includes(q) ||
        item.subject.includes(q) ||
        item.chapter.includes(q) ||
        item.grade.includes(q) ||
        item.tags.some((t) => t.includes(q))
    );
  }, [query]);

  return (
    <main>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "3rem 1.5rem" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 900,
              color: "var(--color-brown)",
              marginBottom: "0.5rem",
            }}
          >
            🔍 搜尋題目
          </h1>
          <p style={{ color: "var(--color-brown-mid)" }}>輸入關鍵字、科目、章節或年級</p>
        </div>

        {/* Search input */}
        <div
          style={{
            position: "relative",
            marginBottom: "2rem",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: "1.25rem",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "1.2rem",
              pointerEvents: "none",
            }}
          >
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋題目內容、科目、章節..."
            style={{
              width: "100%",
              padding: "1rem 1rem 1rem 3.25rem",
              borderRadius: "1rem",
              border: "2px solid var(--color-cream-deep)",
              background: "white",
              fontSize: "1rem",
              color: "var(--color-brown)",
              outline: "none",
              transition: "border-color 0.2s",
              boxShadow: "var(--shadow-card)",
              fontFamily: "var(--font-sans)",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "var(--color-primary)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "var(--color-cream-deep)";
            }}
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                position: "absolute",
                right: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                border: "none",
                background: "var(--color-cream-deep)",
                borderRadius: "50%",
                width: "1.75rem",
                height: "1.75rem",
                cursor: "pointer",
                color: "var(--color-brown-mid)",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Results */}
        {query && (
          <div>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--color-brown-mid)",
                marginBottom: "1rem",
              }}
            >
              找到 <strong style={{ color: "var(--color-brown)" }}>{results.length}</strong> 道相關題目
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {results.map((q) => (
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
                    <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--color-brown-muted)", alignSelf: "center" }}>
                      {q.chapter}
                    </span>
                  </div>
                  <p
                    style={{
                      color: "var(--color-brown)",
                      fontWeight: 500,
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {q.content}
                  </p>
                  <div style={{ marginTop: "0.625rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                    查看詳情 →
                  </div>
                </Link>
              ))}

              {results.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "3rem",
                    background: "white",
                    borderRadius: "1rem",
                    color: "var(--color-brown-muted)",
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>😔</div>
                  <p>
                    沒有找到「{query}」的相關題目
                    <br />
                    <Link href="/browse" style={{ color: "var(--color-primary)", fontWeight: 600 }}>
                      試試瀏覽所有題目
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!query && (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-brown-muted)" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📖</div>
            <p style={{ marginBottom: "1.5rem" }}>試試搜尋：「方程式」、「數學 國一」、「分數」</p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
              {["整數運算", "方程式", "文言文", "現在式", "細胞"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="tag tag-orange"
                  style={{ cursor: "pointer", border: "none", padding: "0.375rem 0.875rem", fontSize: "0.875rem" }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
