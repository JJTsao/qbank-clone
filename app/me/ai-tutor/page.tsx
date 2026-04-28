"use client";

import { useState, useRef, useEffect } from "react";

type PageState = "landing" | "text-input" | "loading" | "result";

const LOADING_STEPS = [
  { icon: "📷", label: "OCR 辨識題目…" },
  { icon: "💡", label: "思考解題策略…" },
  { icon: "🧮", label: "一步步計算…" },
  { icon: "✓", label: "整理答案…" },
];

type AIResult = {
  understand: string;
  strategy: string;
  steps: string[];
  answer: string;
  reminder: string;
  tags: string[];
  confidence: number;
  imagePreview?: string;
  inputText?: string;
};

function getMockResult(text: string, imagePreview?: string): AIResult {
  const t = text.toLowerCase();

  if (t.includes("3x") || t.includes("方程式") || t.includes("equation")) {
    return {
      understand: "題目在問解方程式，已知 3x - 7 = 2x + 5，要求找出 x 的值",
      strategy: "用移項法（等式兩邊同加減同一數，等式仍成立），把含 x 的項移到左邊、數字移到右邊",
      steps: [
        "原式：3x - 7 = 2x + 5",
        "兩邊同時減去 2x，把 x 都集中到左邊 → x - 7 = 5",
        "兩邊同時加 7，把數字移到右邊 → x = 5 + 7",
        "計算右邊 → x = 12",
        "驗算：左邊 = 3(12) - 7 = 29；右邊 = 2(12) + 5 = 29 ✅",
      ],
      answer: "B. x = 12",
      reminder: "移項時符號要改變！把 2x 從右邊移到左邊，要變成「減 2x」；把 -7 從左邊移到右邊，要變成「加 7」。很多學生移項後忘記變號，導致算錯！",
      tags: ["一元一次方程式", "移項法（移項要變號）", "等式性質", "代入驗算"],
      confidence: 99,
      imagePreview,
      inputText: text,
    };
  }
  if (t.includes("分數") || t.includes("通分") || t.includes("3/4") || t.includes("1/6")) {
    return {
      understand: "題目要求計算兩個分數的加法：3/4 + 1/6",
      strategy: "分母不同時需要先通分，找出兩個分母的最小公倍數（LCM），再將分數化為同分母後相加",
      steps: [
        "找 4 和 6 的最小公倍數：4 = 2²，6 = 2×3，LCM = 12",
        "將 3/4 化成 12 為分母：3/4 = 9/12",
        "將 1/6 化成 12 為分母：1/6 = 2/12",
        "分子相加，分母不變：9/12 + 2/12 = 11/12",
        "確認 11/12 已是最簡分數（11 和 12 無公因數）✅",
      ],
      answer: "B. 11/12",
      reminder: "通分時要確保分子也等比例放大！把分母乘以幾，分子就要乘以幾。很多同學只改分母，忘記改分子。",
      tags: ["分數加法", "通分", "最小公倍數（LCM）", "最簡分數"],
      confidence: 98,
      imagePreview,
      inputText: text,
    };
  }
  if (t.includes("goes") || t.includes("go") || t.includes("英文") || t.includes("動詞")) {
    return {
      understand: "題目考英文語法：第三人稱單數（she）搭配一般動詞的現在式變化",
      strategy: "英文現在式中，主詞為第三人稱單數（he/she/it）時，動詞需要加 -s 或 -es",
      steps: [
        "主詞 she → 第三人稱單數",
        "動詞原形 go，時態為現在式（every day 提示）",
        "第三人稱單數現在式規則：go → goes（go 結尾加 -es）",
        "完整句子：She goes to school every day. ✅",
      ],
      answer: "B. goes",
      reminder: "記住第三人稱單數動詞變化：一般加 -s；以 s/x/o/ch/sh 結尾加 -es；子音 + y 結尾要去 y 加 -ies（如 study → studies）",
      tags: ["第三人稱單數", "現在式動詞變化", "-es 結尾規則"],
      confidence: 99,
      imagePreview,
      inputText: text,
    };
  }
  if (t.includes("細胞") || t.includes("光合") || t.includes("葉綠")) {
    return {
      understand: "題目問的是細胞核的功能，要找出「不是細胞核功能」的選項",
      strategy: "先逐一確認細胞核的功能：控制生命活動、儲存遺傳物質（DNA）、指導蛋白質合成。光合作用是葉綠體的功能，與細胞核無關。",
      steps: [
        "A. 控制細胞的生命活動 → ✅ 是細胞核的功能",
        "B. 儲存遺傳物質（DNA）→ ✅ 是細胞核的功能",
        "C. 進行光合作用 → ❌ 光合作用在葉綠體進行，不是細胞核",
        "D. 指導蛋白質合成 → ✅ DNA 轉錄指導蛋白質合成",
        "答案是 C，因為光合作用與細胞核無關 ✅",
      ],
      answer: "C. 進行光合作用",
      reminder: "光合作用在葉綠體進行，細胞呼吸在粒線體進行，遺傳物質儲存在細胞核。這三個是最常考的細胞器功能！",
      tags: ["細胞核功能", "葉綠體", "光合作用", "生物題"],
      confidence: 97,
      imagePreview,
      inputText: text,
    };
  }

  // Generic fallback
  return {
    understand: `題目在詢問：「${text.slice(0, 50)}${text.length > 50 ? "…" : ""}」`,
    strategy: "仔細閱讀題意，找出已知條件與求解目標，選擇合適的解題方法逐步推導",
    steps: [
      "閱讀題目，確認已知資訊",
      "分析題目要求的目標",
      "套用對應的公式或定理",
      "代入數值計算",
      "驗算並確認答案合理 ✅",
    ],
    answer: "請對照選項，確認計算結果",
    reminder: "解題時建議先畫圖或列式，有助於釐清思路。若還是看不懂，可以按「看不懂」讓我換個方式說明！",
    tags: ["解題策略", "逐步推導"],
    confidence: 85,
    imagePreview,
    inputText: text,
  };
}

export default function AITutorPage() {
  const [state, setState] = useState<PageState>("landing");
  const [textInput, setTextInput] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AIResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"helpful" | "unclear" | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [useCount] = useState(12);

  useEffect(() => {
    if (state === "text-input") {
      setTimeout(() => textareaRef.current?.focus(), 50);
    }
  }, [state]);

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const preview = ev.target?.result as string;
      setImagePreview(preview);
      startLoading("（圖片題目）", preview);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function startLoading(text: string, preview?: string) {
    setState("loading");
    setLoadingStep(0);
    setFeedback(null);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setLoadingStep(step);
      if (step >= LOADING_STEPS.length) {
        clearInterval(interval);
        setTimeout(() => {
          setResult(getMockResult(text, preview));
          setState("result");
        }, 400);
      }
    }, 700);
  }

  function handleTextSubmit() {
    if (!textInput.trim()) return;
    startLoading(textInput);
  }

  function handleReset() {
    setState("landing");
    setResult(null);
    setImagePreview(null);
    setTextInput("");
    setLoadingStep(0);
    setFeedback(null);
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "760px" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          🤖 AI 助教
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          拍題目給 AI，得到一步步詳解。卡關的題目都可以問！
        </p>
      </div>

      {/* Main Card */}
      <div className="card" style={{ padding: "1.75rem", marginBottom: "1.5rem", position: "relative" }}>
        {/* Card Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{ width: "2rem", height: "2rem", borderRadius: "50%", background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>
              🤖
            </div>
            <span style={{ fontWeight: 800, color: "var(--color-primary)", fontSize: "1rem" }}>AI 助教</span>
          </div>
          {(state === "result" || state === "loading" || state === "text-input") && (
            <button onClick={handleReset} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-brown-muted)", fontSize: "0.875rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem" }}>
              ✕ 關閉
            </button>
          )}
        </div>

        {/* ── LANDING ── */}
        {state === "landing" && (
          <>
            <p style={{ fontSize: "0.875rem", color: "var(--color-brown-mid)", marginBottom: "1.25rem", textAlign: "center" }}>
              學生模式：拍照上傳題目，或直接輸入文字
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              {/* Photo */}
              <button
                onClick={() => fileRef.current?.click()}
                style={{
                  padding: "1.75rem 1rem", borderRadius: "1rem",
                  border: "2px dashed var(--color-primary-light)",
                  background: "var(--color-cream-orange)", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "0.625rem",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary)"; (e.currentTarget as HTMLElement).style.background = "#FFE8C8"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary-light)"; (e.currentTarget as HTMLElement).style.background = "var(--color-cream-orange)"; }}
              >
                <span style={{ fontSize: "2rem" }}>📷</span>
                <span style={{ fontWeight: 800, color: "var(--color-primary)", fontSize: "0.95rem" }}>拍照上傳</span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>手寫或印刷題</span>
              </button>

              {/* Text */}
              <button
                onClick={() => setState("text-input")}
                style={{
                  padding: "1.75rem 1rem", borderRadius: "1rem",
                  border: "2px dashed var(--color-primary-light)",
                  background: "var(--color-cream-orange)", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "0.625rem",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary)"; (e.currentTarget as HTMLElement).style.background = "#FFE8C8"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary-light)"; (e.currentTarget as HTMLElement).style.background = "var(--color-cream-orange)"; }}
              >
                <span style={{ fontSize: "2rem" }}>⌨️</span>
                <span style={{ fontWeight: 800, color: "var(--color-primary)", fontSize: "0.95rem" }}>輸入文字</span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>複製貼上題目</span>
              </button>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", textAlign: "center" }}>
              💡 提示：拍照時對齊題目、避免反光，能讓 OCR 更準確
            </p>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handlePhotoSelect} style={{ display: "none" }} />
          </>
        )}

        {/* ── TEXT INPUT ── */}
        {state === "text-input" && (
          <div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-brown-mid)", marginBottom: "1rem" }}>
              請貼上或輸入你想問的題目，含選項一起貼效果更好
            </p>
            <textarea
              ref={textareaRef}
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleTextSubmit(); }}
              rows={6}
              placeholder={"例如：\n解方程式 3x - 7 = 2x + 5，x 等於多少？\nA. x = 8\nB. x = 12\nC. x = -2\nD. x = 6"}
              style={{
                width: "100%", padding: "0.875rem 1rem", borderRadius: "0.875rem",
                border: "2px solid var(--color-primary-light)", fontSize: "0.9rem",
                background: "var(--color-cream-warm)", color: "var(--color-brown)",
                outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.7,
                marginBottom: "0.75rem",
              }}
              onFocus={e => { e.currentTarget.style.borderColor = "var(--color-primary)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "var(--color-primary-light)"; }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>
                {textInput.length} 字 · ⌘Enter 送出
              </span>
              <div style={{ display: "flex", gap: "0.625rem" }}>
                <button onClick={() => setState("landing")} className="btn-secondary" style={{ fontSize: "0.875rem", padding: "0.5rem 1rem" }}>
                  取消
                </button>
                <button onClick={handleTextSubmit} disabled={!textInput.trim()} className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem", opacity: textInput.trim() ? 1 : 0.4 }}>
                  送出解題 →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── LOADING ── */}
        {state === "loading" && (
          <div>
            {/* Image preview */}
            {imagePreview && (
              <div style={{ marginBottom: "1.25rem", borderRadius: "0.875rem", overflow: "hidden", maxHeight: "220px", display: "flex", justifyContent: "center", background: "#000" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imagePreview} alt="上傳的題目" style={{ maxHeight: "220px", objectFit: "contain" }} />
              </div>
            )}
            {/* Text preview */}
            {!imagePreview && result === null && textInput && (
              <div style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "var(--color-cream-warm)", border: "1px solid var(--color-cream-deep)", marginBottom: "1.25rem", fontSize: "0.875rem", color: "var(--color-brown-mid)", lineHeight: 1.7 }}>
                {textInput}
              </div>
            )}
            {/* Steps */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {LOADING_STEPS.map((step, i) => {
                const done = i < loadingStep;
                const active = i === loadingStep;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 0.875rem", borderRadius: "0.625rem", background: done ? "var(--color-cream-warm)" : "transparent", opacity: done || active ? 1 : 0.3, transition: "all 0.4s ease" }}>
                    <div style={{
                      width: "1.5rem", height: "1.5rem", borderRadius: "50%", flexShrink: 0,
                      background: done ? "var(--color-sage-dark)" : active ? "var(--color-primary)" : "var(--color-cream-deep)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem",
                    }}>
                      {done ? <span style={{ color: "white", fontWeight: 800, fontSize: "0.7rem" }}>✓</span> : active ? <span style={{ color: "white" }}>⋯</span> : <span style={{ color: "var(--color-brown-muted)" }}>○</span>}
                    </div>
                    <span style={{ fontSize: "0.875rem", fontWeight: active ? 700 : 500, color: done ? "var(--color-sage-deep)" : active ? "var(--color-primary)" : "var(--color-brown-muted)" }}>
                      {step.icon} {step.label}
                    </span>
                    {active && (
                      <span style={{ marginLeft: "auto", display: "inline-flex", gap: "2px" }}>
                        {[0,1,2].map(d => (
                          <span key={d} style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--color-primary)", display: "inline-block", animation: "pulse-warm 1s ease infinite", animationDelay: `${d * 0.2}s` }} />
                        ))}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {state === "result" && result && (
          <div>
            {/* Image / text preview toggle */}
            {(result.imagePreview || result.inputText) && (
              <details style={{ marginBottom: "1.25rem" }}>
                <summary style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 700, cursor: "pointer", userSelect: "none" }}>
                  ▶ 查看你上傳的題目
                </summary>
                <div style={{ marginTop: "0.75rem", borderRadius: "0.75rem", overflow: "hidden", border: "1px solid var(--color-cream-deep)" }}>
                  {result.imagePreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={result.imagePreview} alt="題目" style={{ width: "100%", maxHeight: "300px", objectFit: "contain", background: "#f5f5f5" }} />
                  ) : (
                    <div style={{ padding: "1rem", background: "var(--color-cream-warm)", fontSize: "0.875rem", color: "var(--color-brown)", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                      {result.inputText}
                    </div>
                  )}
                </div>
              </details>
            )}

            {/* 理解題目 */}
            <div style={{ marginBottom: "1.125rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-brown-mid)", marginBottom: "0.375rem" }}>
                📖 理解題目
              </div>
              <p style={{ fontSize: "0.9rem", color: "var(--color-brown)", lineHeight: 1.7 }}>{result.understand}</p>
            </div>

            {/* 思路 */}
            <div style={{ marginBottom: "1.125rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-brown-mid)", marginBottom: "0.375rem" }}>
                💡 思路
              </div>
              <p style={{ fontSize: "0.9rem", color: "var(--color-brown)", lineHeight: 1.7 }}>{result.strategy}</p>
            </div>

            {/* 計算步驟 */}
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-brown-mid)", marginBottom: "0.625rem" }}>
                🧮 計算步驟
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {result.steps.map((step, i) => (
                  <div key={i} style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "var(--color-cream-warm)", border: "1px solid var(--color-cream-deep)", fontSize: "0.875rem", color: "var(--color-brown)", lineHeight: 1.7 }}>
                    第 {i + 1} 步：{step}
                  </div>
                ))}
              </div>
            </div>

            {/* 答案 */}
            <div style={{ padding: "1rem 1.25rem", borderRadius: "0.875rem", background: "#D1FAE5", border: "1.5px solid var(--color-sage-dark)", marginBottom: "1rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "#065F46", marginBottom: "0.375rem" }}>✓ 答案</div>
              <div style={{ fontSize: "1.25rem", fontWeight: 900, color: "#047857" }}>{result.answer}</div>
            </div>

            {/* 提醒 */}
            <div style={{ padding: "0.875rem 1.125rem", borderRadius: "0.875rem", background: "var(--color-cream-orange)", border: "1px solid var(--color-primary-light)", marginBottom: "1rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-primary-dark)", marginBottom: "0.375rem" }}>提醒</div>
              <p style={{ fontSize: "0.8rem", color: "var(--color-brown-mid)", lineHeight: 1.7 }}>💡 {result.reminder}</p>
            </div>

            {/* Tags + confidence */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                {result.tags.map(tag => (
                  <span key={tag} style={{ padding: "0.2rem 0.625rem", borderRadius: "999px", background: "var(--color-cream-deep)", fontSize: "0.75rem", color: "var(--color-brown-mid)", fontWeight: 500 }}>
                    {tag}
                  </span>
                ))}
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)", fontWeight: 600, flexShrink: 0 }}>
                信心度 {result.confidence}%
              </span>
            </div>

            {/* Feedback */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.875rem", borderTop: "1px solid var(--color-cream-deep)" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)" }}>這個解答有幫助嗎？</span>
              <div style={{ display: "flex", gap: "0.625rem" }}>
                <button
                  onClick={() => setFeedback("helpful")}
                  style={{ padding: "0.375rem 1rem", borderRadius: "0.625rem", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "0.8rem", transition: "all 0.15s ease", background: feedback === "helpful" ? "#D1FAE5" : "var(--color-cream-deep)", color: feedback === "helpful" ? "#065F46" : "var(--color-brown-mid)" }}
                >
                  👍 有幫助
                </button>
                <button
                  onClick={() => setFeedback("unclear")}
                  style={{ padding: "0.375rem 1rem", borderRadius: "0.625rem", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "0.8rem", transition: "all 0.15s ease", background: feedback === "unclear" ? "#FEE2E2" : "var(--color-cream-deep)", color: feedback === "unclear" ? "#DC2626" : "var(--color-brown-mid)" }}
                >
                  👎 看不懂
                </button>
              </div>
            </div>
            {feedback === "unclear" && (
              <div style={{ marginTop: "0.875rem", padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "var(--color-cream-orange)", fontSize: "0.875rem", color: "var(--color-brown-mid)" }}>
                沒關係！我換個方式說明一下：<br />
                <strong>用最簡單的話說：</strong>把含 x 的項移到等號同一邊，其他項移到另一邊，合併後解出 x。每次「移項」就是把加法改成減法（或反過來）。
              </div>
            )}

            {/* Ask another */}
            <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
              <button onClick={handleReset} style={{ fontSize: "0.875rem", color: "var(--color-primary)", background: "none", border: "none", cursor: "pointer", fontWeight: 700, textDecoration: "underline" }}>
                ➕ 再問一道題
              </button>
            </div>
          </div>
        )}
      </div>

      {/* How to ask well */}
      {state === "landing" && (
        <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
          <h3 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            💡 怎麼問才會解得好
          </h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {[
              { icon: "✓", text: "拍照時對齊題目、避免反光、字要清楚", ok: true },
              { icon: "✓", text: "含選項的選擇題：拍下完整選項，AI 會直接告訴你選哪個", ok: true },
              { icon: "✓", text: "解完看不懂？按「👎 看不懂」，我們會用更白話的方式重講", ok: true },
              { icon: "⚠️", text: "圖形題（幾何證明、地圖題）AI 可能不夠準，建議找老師", ok: false },
            ].map((item, i) => (
              <li key={i} style={{ display: "flex", gap: "0.625rem", alignItems: "flex-start" }}>
                <span style={{ color: item.ok ? "var(--color-sage-deep)" : "var(--color-amber)", fontWeight: 700, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ fontSize: "0.875rem", color: "var(--color-brown-mid)", lineHeight: 1.6 }}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Usage stats */}
      <div style={{ textAlign: "center", padding: "1rem" }}>
        <div style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem" }}>
          最近 7 天用了 {useCount} 次 AI 助教
        </div>
        <div style={{ fontSize: "0.8rem", color: "var(--color-brown-muted)", marginTop: "0.25rem" }}>
          補習班共用方案，不限次數
        </div>
      </div>
    </div>
  );
}
