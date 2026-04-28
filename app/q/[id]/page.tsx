import Link from "next/link";
import { QUESTIONS } from "@/lib/mockData";
import { notFound } from "next/navigation";

const DIFFICULTY_COLOR: Record<string, string> = {
  易: "tag-sage",
  中: "tag-amber",
  難: "tag-coral",
};

export default function QuestionPage({ params }: { params: { id: string } }) {
  const question = QUESTIONS.find((q) => q.id === params.id);

  if (!question) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
        <h1 style={{ fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.75rem" }}>
          找不到這道題目
        </h1>
        <p style={{ color: "var(--color-brown-mid)", marginBottom: "1.5rem" }}>
          題目 ID「{params.id}」不存在，可能已被移除或連結有誤。
        </p>
        <Link href="/browse" className="btn-primary">
          回題庫瀏覽 →
        </Link>
      </div>
    );
  }

  return (
    <main>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Back */}
        <Link
          href="/browse"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            color: "var(--color-brown-mid)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 500,
            marginBottom: "2rem",
          }}
        >
          ← 回題庫
        </Link>

        {/* Tags */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          <span className="tag tag-blue">{question.grade}</span>
          <span className="tag tag-orange">{question.subject}</span>
          <span className={`tag ${DIFFICULTY_COLOR[question.difficulty]}`}>{question.difficulty}</span>
          <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", alignSelf: "center", marginLeft: "0.25rem" }}>
            {question.chapter}
          </span>
        </div>

        {/* Question */}
        <div
          style={{
            background: "white",
            borderRadius: "1.25rem",
            padding: "2rem",
            boxShadow: "var(--shadow-card)",
            marginBottom: "1.25rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
            {question.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "0.2rem 0.625rem",
                  borderRadius: "999px",
                  background: "var(--color-cream-deep)",
                  fontSize: "0.75rem",
                  color: "var(--color-brown-mid)",
                  fontWeight: 500,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              color: "var(--color-brown)",
              lineHeight: 1.8,
              marginBottom: "1.75rem",
            }}
          >
            {question.content}
          </h1>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {question.options.map((opt, i) => {
              const letter = opt[0]; // A, B, C, D
              const isAnswer = letter === question.answer;
              return (
                <div
                  key={i}
                  style={{
                    padding: "1rem 1.25rem",
                    borderRadius: "0.875rem",
                    border: `2px solid ${isAnswer ? "var(--color-sage-dark)" : "var(--color-cream-deep)"}`,
                    background: isAnswer ? "#D1FAE5" : "var(--color-cream-warm)",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "1.75rem",
                      height: "1.75rem",
                      borderRadius: "50%",
                      background: isAnswer ? "var(--color-sage-dark)" : "var(--color-cream-deep)",
                      color: isAnswer ? "white" : "var(--color-brown-muted)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.8rem",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {letter}
                  </div>
                  <span
                    style={{
                      fontSize: "0.95rem",
                      color: isAnswer ? "#065F46" : "var(--color-brown)",
                      fontWeight: isAnswer ? 700 : 500,
                      lineHeight: 1.6,
                    }}
                  >
                    {opt.slice(3)}
                  </span>
                  {isAnswer && (
                    <span style={{ marginLeft: "auto", fontSize: "1rem" }}>✅</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Answer */}
        <div
          style={{
            background: "white",
            borderRadius: "1.25rem",
            padding: "1.5rem 2rem",
            boxShadow: "var(--shadow-card)",
            marginBottom: "1.25rem",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
              marginBottom: "0.75rem",
            }}
          >
            <div
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "50%",
                background: "var(--color-sage-dark)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1rem",
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem" }}>
              正確答案：{question.answer}
            </h2>
          </div>
        </div>

        {/* AI Explanation */}
        <div
          style={{
            background: "linear-gradient(135deg, var(--color-cream-orange) 0%, var(--color-cream-deep) 100%)",
            borderRadius: "1.25rem",
            padding: "1.5rem 2rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.75rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🤖</span>
            <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem" }}>
              AI 詳解
            </h2>
          </div>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.9rem", lineHeight: 1.8 }}>
            {question.explanation}
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
          <Link href="/browse" className="btn-secondary">
            ← 回題庫
          </Link>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button className="btn-secondary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
              🔖 收藏
            </button>
            <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}>
              ➕ 加入試卷
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
