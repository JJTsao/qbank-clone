"use client";

import { useState } from "react";
import { QUESTIONS, GRADE_OPTIONS, SUBJECT_OPTIONS, DIFFICULTY_OPTIONS } from "@/lib/mockData";

type PracticeState = "setup" | "practicing" | "done";

export default function PracticePage() {
  const [state, setState] = useState<PracticeState>("setup");
  const [grade, setGrade] = useState("全部");
  const [subject, setSubject] = useState("數學");
  const [difficulty, setDifficulty] = useState("全部");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ id: string; correct: boolean }[]>([]);
  const [showExplain, setShowExplain] = useState(false);

  const pool = QUESTIONS.filter((q) => {
    if (grade !== "全部" && q.grade !== grade) return false;
    if (subject !== "全部" && q.subject !== subject) return false;
    if (difficulty !== "全部" && q.difficulty !== difficulty) return false;
    return true;
  }).slice(0, 5);

  const currentQ = pool[current];
  const isCorrect = selected !== null && currentQ && selected[0] === currentQ.answer;

  function startPractice() {
    if (pool.length === 0) return;
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setShowExplain(false);
    setState("practicing");
  }

  function handleSelect(opt: string) {
    if (selected) return;
    setSelected(opt);
  }

  function handleNext() {
    if (!selected || !currentQ) return;
    const correct = selected[0] === currentQ.answer;
    setAnswers((prev) => [...prev, { id: currentQ.id, correct }]);
    if (current + 1 >= pool.length) {
      setState("done");
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowExplain(false);
    }
  }

  const correctCount = answers.filter((a) => a.correct).length;

  if (state === "done") {
    const pct = Math.round((correctCount / pool.length) * 100);
    return (
      <div style={{ padding: "3rem 2rem", maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>{pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "💪"}</div>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.5rem" }}>
          練習完成！
        </h1>
        <p style={{ color: "var(--color-brown-mid)", marginBottom: "2rem" }}>
          答對 {correctCount} / {pool.length} 題
        </p>
        <div style={{ width: "8rem", height: "8rem", borderRadius: "50%", background: pct >= 80 ? "var(--color-sage-deep)" : pct >= 60 ? "var(--color-amber)" : "var(--color-coral)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem", flexDirection: "column" }}>
          <span style={{ fontSize: "2rem", fontWeight: 900, color: "white" }}>{pct}%</span>
          <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.85)" }}>答對率</span>
        </div>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button onClick={() => setState("setup")} className="btn-secondary">重新設定</button>
          <button onClick={startPractice} className="btn-primary">再練一次</button>
        </div>
      </div>
    );
  }

  if (state === "practicing" && currentQ) {
    return (
      <div style={{ padding: "2rem", maxWidth: "680px", margin: "0 auto" }}>
        {/* Progress */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--color-brown-mid)" }}>
            第 {current + 1} / {pool.length} 題
          </span>
          <button onClick={() => setState("setup")} style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", background: "none", border: "none", cursor: "pointer" }}>
            結束練習
          </button>
        </div>
        <div className="progress-bar" style={{ marginBottom: "1.75rem" }}>
          <div className="progress-fill" style={{ width: `${((current) / pool.length) * 100}%` }} />
        </div>

        {/* Tags */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
          <span className="tag tag-blue">{currentQ.grade}</span>
          <span className="tag tag-orange">{currentQ.subject}</span>
          <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", alignSelf: "center" }}>{currentQ.chapter}</span>
        </div>

        {/* Question */}
        <div className="card" style={{ padding: "1.75rem", marginBottom: "1rem" }}>
          <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--color-brown)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            {currentQ.content}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {currentQ.options.map((opt) => {
              const letter = opt[0];
              const isAnswer = letter === currentQ.answer;
              const isSelected = selected && selected[0] === letter;
              let bg = "var(--color-cream-warm)";
              let border = "var(--color-cream-deep)";
              let color = "var(--color-brown)";
              if (selected) {
                if (isAnswer) { bg = "#D1FAE5"; border = "var(--color-sage-dark)"; color = "#065F46"; }
                else if (isSelected) { bg = "#FEE2E2"; border = "#F87171"; color = "#991B1B"; }
              } else if (isSelected) { bg = "var(--color-cream-orange)"; border = "var(--color-primary)"; }
              return (
                <button key={opt} onClick={() => handleSelect(opt)} style={{
                  padding: "0.875rem 1rem", borderRadius: "0.75rem", border: `2px solid ${border}`,
                  background: bg, color, display: "flex", gap: "0.875rem", alignItems: "flex-start",
                  cursor: selected ? "default" : "pointer", textAlign: "left", width: "100%",
                  fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 500, lineHeight: 1.6,
                }}>
                  <span style={{ fontWeight: 800, flexShrink: 0 }}>{letter}.</span>
                  {opt.slice(3)}
                  {selected && isAnswer && <span style={{ marginLeft: "auto" }}>✅</span>}
                  {selected && isSelected && !isAnswer && <span style={{ marginLeft: "auto" }}>❌</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explanation */}
        {selected && (
          <div style={{ marginBottom: "1rem" }}>
            <button onClick={() => setShowExplain((v) => !v)} style={{
              fontSize: "0.8rem", color: "var(--color-primary)", background: "none", border: "none", cursor: "pointer", fontWeight: 700,
            }}>
              {showExplain ? "▲ 收起解析" : "▼ 查看解析"}
            </button>
            {showExplain && (
              <div style={{ padding: "1rem 1.25rem", borderRadius: "0.75rem", background: "var(--color-cream-orange)", marginTop: "0.625rem", fontSize: "0.875rem", color: "var(--color-brown-mid)", lineHeight: 1.7 }}>
                🤖 {currentQ.explanation}
              </div>
            )}
          </div>
        )}

        <button onClick={handleNext} disabled={!selected} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: selected ? 1 : 0.4 }}>
          {current + 1 >= pool.length ? "查看結果" : "下一題 →"}
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "560px" }}>
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          🎯 自由練習
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          選擇條件，立即開始練習
        </p>
      </div>

      <div className="card" style={{ padding: "1.75rem" }}>
        {[
          { label: "年級", options: GRADE_OPTIONS, value: grade, setter: setGrade },
          { label: "科目", options: SUBJECT_OPTIONS, value: subject, setter: setSubject },
          { label: "難度", options: DIFFICULTY_OPTIONS, value: difficulty, setter: setDifficulty },
        ].map((field) => (
          <div key={field.label} style={{ marginBottom: "1.25rem" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", marginBottom: "0.5rem" }}>{field.label}</div>
            <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
              {field.options.map((opt) => (
                <button key={opt} onClick={() => field.setter(opt)} style={{
                  padding: "0.375rem 0.875rem", borderRadius: "999px", border: "none", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600,
                  background: field.value === opt ? "var(--color-primary)" : "var(--color-cream-deep)",
                  color: field.value === opt ? "white" : "var(--color-brown-mid)",
                }}>{opt}</button>
              ))}
            </div>
          </div>
        ))}

        <div style={{ padding: "0.875rem", borderRadius: "0.625rem", background: "var(--color-cream-warm)", marginBottom: "1.25rem", fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>
          符合條件：<strong style={{ color: "var(--color-primary)" }}>{pool.length}</strong> 題（將練習前 5 題）
        </div>

        <button onClick={startPractice} disabled={pool.length === 0} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: pool.length > 0 ? 1 : 0.4 }}>
          開始練習 →
        </button>
      </div>
    </div>
  );
}
