"use client";

import { useState } from "react";
import Link from "next/link";
import { QUESTIONS, CHAPTERS, GRADE_OPTIONS, SUBJECT_OPTIONS } from "@/lib/mockData";

type Question = typeof QUESTIONS[0];

const SOURCES = [
  { id: "public", label: "平台公開題庫", count: "48,320 題" },
  { id: "shared", label: "補習班共用題庫", count: "1,240 題" },
  { id: "private", label: "我的私有題庫", count: "320 題" },
];

export default function ComposePage() {
  const [sources, setSources] = useState<string[]>(["public"]);
  const [selectedGrade, setSelectedGrade] = useState<string[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string[]>([]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [easyPct, setEasyPct] = useState(40);
  const [medPct, setMedPct] = useState(40);
  const [hardPct, setHardPct] = useState(20);
  const [count, setCount] = useState(15);
  const [generated, setGenerated] = useState<Question[]>([]);
  const [locked, setLocked] = useState<Set<string>>(new Set());

  const toggleSource = (id: string) => {
    setSources((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };
  const toggleItem = (arr: string[], val: string, set: (v: string[]) => void) => {
    set(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);
  };

  const generate = () => {
    const pool = QUESTIONS.slice();
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, count);
    setGenerated(shuffled);
    setLocked(new Set());
  };

  const replace = (id: string) => {
    const pool = QUESTIONS.filter((q) => !generated.some((g) => g.id === q.id));
    if (pool.length === 0) return;
    const replacement = pool[Math.floor(Math.random() * pool.length)];
    setGenerated((prev) => prev.map((q) => (q.id === id ? replacement : q)));
  };

  const toggleLock = (id: string) => {
    setLocked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--color-brown)", marginBottom: "0.25rem" }}>
            ✨ 智能組卷
          </h1>
          <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
            依條件隨機抽題，30 秒生成客製試卷
          </p>
        </div>
        <Link href="/teacher/compose/manual" style={{ padding: "0.5rem 1.25rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)", color: "var(--color-brown-mid)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600 }}>
          ✏️ 手動編題
        </Link>
      </div>

      <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
        {/* Settings panel */}
        <aside
          style={{
            width: "16rem",
            flexShrink: 0,
            background: "white",
            borderRadius: "1.25rem",
            padding: "1.5rem",
            boxShadow: "var(--shadow-card)",
            position: "sticky",
            top: "1rem",
          }}
        >
          {/* Sources */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              題庫來源
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {SOURCES.map((s) => (
                <label
                  key={s.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.625rem",
                    cursor: "pointer",
                    padding: "0.5rem 0.625rem",
                    borderRadius: "0.5rem",
                    background: sources.includes(s.id) ? "var(--color-cream-orange)" : "transparent",
                    transition: "background 0.15s",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={sources.includes(s.id)}
                    onChange={() => toggleSource(s.id)}
                    style={{ accentColor: "var(--color-primary)", width: "1rem", height: "1rem" }}
                  />
                  <div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-brown)" }}>{s.label}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>{s.count}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Grade */}
          <FilterGroup label="年級" options={GRADE_OPTIONS.slice(1)} selected={selectedGrade} toggle={(v) => toggleItem(selectedGrade, v, setSelectedGrade)} />

          {/* Subject */}
          <FilterGroup label="科目" options={SUBJECT_OPTIONS.slice(1).slice(0, 3)} selected={selectedSubject} toggle={(v) => toggleItem(selectedSubject, v, setSelectedSubject)} />

          {/* Chapters */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                章節
              </div>
              <button
                onClick={() => setSelectedChapters(CHAPTERS.map((c) => c.name))}
                style={{ fontSize: "0.7rem", color: "var(--color-primary)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}
              >
                全選
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
              {CHAPTERS.map((c) => (
                <button
                  key={c.name}
                  onClick={() => toggleItem(selectedChapters, c.name, setSelectedChapters)}
                  style={{
                    padding: "0.25rem 0.5rem",
                    borderRadius: "0.375rem",
                    border: "none",
                    background: selectedChapters.includes(c.name) ? "var(--color-cream-orange)" : "var(--color-cream-deep)",
                    color: selectedChapters.includes(c.name) ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
                    fontSize: "0.7rem",
                    fontWeight: selectedChapters.includes(c.name) ? 700 : 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              難度分布
            </div>
            {[
              { label: "易", value: easyPct, set: setEasyPct, color: "var(--color-sage-dark)" },
              { label: "中", value: medPct, set: setMedPct, color: "var(--color-amber)" },
              { label: "難", value: hardPct, set: setHardPct, color: "var(--color-coral)" },
            ].map((d) => (
              <div key={d.label} style={{ marginBottom: "0.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-brown)", fontWeight: 600 }}>{d.label}</span>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: d.color }}>{d.value}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={d.value}
                  onChange={(e) => d.set(Number(e.target.value))}
                  style={{ width: "100%", accentColor: d.color }}
                />
              </div>
            ))}
          </div>

          {/* Count */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              題數：{count} 題
            </div>
            <input
              type="range"
              min={1}
              max={50}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              style={{ width: "100%", accentColor: "var(--color-primary)" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--color-brown-muted)" }}>
              <span>1</span>
              <span>50</span>
            </div>
          </div>

          <button
            onClick={generate}
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
          >
            🎲 隨機組卷
          </button>
        </aside>

        {/* Preview area */}
        <div style={{ flex: 1 }}>
          {generated.length === 0 ? (
            <div
              style={{
                background: "white",
                borderRadius: "1.25rem",
                padding: "3rem 2rem",
                textAlign: "center",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem" }}>📋</div>
              <h3 style={{ fontWeight: 800, color: "var(--color-brown)", marginBottom: "1rem", fontSize: "1.1rem" }}>
                設定條件後點擊「隨機組卷」
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", maxWidth: "28rem", margin: "0 auto", textAlign: "left" }}>
                {[
                  { emoji: "💡", tip: "建議從單一章節開始，再逐步混合多章節", note: "可以選擇不同難度比例" },
                  { emoji: "🔒", tip: "鎖定喜歡的題目，再重新抽剩餘題目", note: "靈活調整試卷組合" },
                  { emoji: "📊", tip: "參考班級弱點熱圖決定章節比重", note: "讓練習更有針對性" },
                  { emoji: "🔄", tip: "對個別題目不滿意？點替換重新抽", note: "每道題都可單獨更換" },
                ].map((item) => (
                  <div
                    key={item.emoji}
                    style={{
                      display: "flex",
                      gap: "0.875rem",
                      padding: "0.875rem",
                      borderRadius: "0.75rem",
                      background: "var(--color-cream-warm)",
                    }}
                  >
                    <span style={{ fontSize: "1.25rem" }}>{item.emoji}</span>
                    <div>
                      <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-brown)" }}>{item.tip}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>{item.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
                <div>
                  <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem" }}>
                    組卷預覽 — {generated.length} 道題目
                  </h3>
                  <p style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>
                    🔒 鎖定後重新組卷不會替換此題
                  </p>
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button onClick={generate} className="btn-secondary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
                    🎲 重新組卷
                  </button>
                  <button className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
                    📥 下載 PDF
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {generated.map((q, i) => (
                  <div
                    key={q.id}
                    style={{
                      background: "white",
                      borderRadius: "1rem",
                      padding: "1.25rem 1.5rem",
                      boxShadow: "var(--shadow-card)",
                      borderLeft: `4px solid ${locked.has(q.id) ? "var(--color-amber)" : "var(--color-cream-deep)"}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.625rem", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)" }}>
                            Q{i + 1}
                          </span>
                          <span className="tag tag-blue">{q.grade}</span>
                          <span className="tag tag-orange">{q.subject}</span>
                          <span className={`tag ${q.difficulty === "易" ? "tag-sage" : q.difficulty === "中" ? "tag-amber" : "tag-coral"}`}>
                            {q.difficulty}
                          </span>
                        </div>
                        <p style={{ fontSize: "0.9rem", color: "var(--color-brown)", fontWeight: 500, lineHeight: 1.6 }}>
                          {q.content}
                        </p>
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
                        <button
                          onClick={() => toggleLock(q.id)}
                          style={{
                            width: "2rem",
                            height: "2rem",
                            borderRadius: "0.5rem",
                            border: "none",
                            background: locked.has(q.id) ? "#FEF3C7" : "var(--color-cream-deep)",
                            cursor: "pointer",
                            fontSize: "0.875rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          title={locked.has(q.id) ? "解除鎖定" : "鎖定此題"}
                        >
                          {locked.has(q.id) ? "🔒" : "🔓"}
                        </button>
                        <button
                          onClick={() => !locked.has(q.id) && replace(q.id)}
                          disabled={locked.has(q.id)}
                          style={{
                            width: "2rem",
                            height: "2rem",
                            borderRadius: "0.5rem",
                            border: "none",
                            background: locked.has(q.id) ? "var(--color-cream-deep)" : "var(--color-cream-orange)",
                            cursor: locked.has(q.id) ? "not-allowed" : "pointer",
                            fontSize: "0.875rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            opacity: locked.has(q.id) ? 0.5 : 1,
                          }}
                          title="替換此題"
                        >
                          🔄
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, options, selected, toggle }: { label: string; options: string[]; selected: string[]; toggle: (v: string) => void }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-brown-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
        {label}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            style={{
              padding: "0.25rem 0.625rem",
              borderRadius: "0.5rem",
              border: "none",
              background: selected.includes(opt) ? "var(--color-cream-orange)" : "var(--color-cream-deep)",
              color: selected.includes(opt) ? "var(--color-primary-dark)" : "var(--color-brown-mid)",
              fontSize: "0.8rem",
              fontWeight: selected.includes(opt) ? 700 : 500,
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
