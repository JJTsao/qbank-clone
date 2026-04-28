"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("王小明");
  const [school, setSchool] = useState("大安國中");
  const [grade, setGrade] = useState("國一");
  const [email, setEmail] = useState("wang.xiaoming@student.tw");
  const [saved, setSaved] = useState(false);
  const [notifyScore, setNotifyScore] = useState(true);
  const [notifyStreak, setNotifyStreak] = useState(true);
  const [notifyWeekly, setNotifyWeekly] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "640px" }}>
      <div style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--color-brown)", marginBottom: "0.25rem" }}>
          👤 個人資料
        </h1>
        <p style={{ color: "var(--color-brown-mid)", fontSize: "0.875rem" }}>
          管理你的帳號資訊與通知設定
        </p>
      </div>

      {/* Avatar */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem", display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <div style={{ width: "5rem", height: "5rem", borderRadius: "50%", background: "linear-gradient(135deg, var(--color-primary), var(--color-amber))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
          🎓
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--color-brown)", marginBottom: "0.25rem" }}>{name}</div>
          <div style={{ fontSize: "0.875rem", color: "var(--color-brown-mid)", marginBottom: "0.75rem" }}>{school} · {grade}</div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <span className="tag tag-orange">積分 2,840</span>
            <span className="tag tag-sage">連續 12 天</span>
            <span className="tag tag-blue">班級第 1 名</span>
          </div>
        </div>
      </div>

      {/* Basic Info */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1.25rem" }}>基本資料</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { label: "姓名", value: name, setter: setName },
            { label: "學校", value: school, setter: setSchool },
            { label: "Email", value: email, setter: setEmail },
          ].map((field) => (
            <div key={field.label}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>
                {field.label}
              </label>
              <input
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                style={{
                  width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem",
                  border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem",
                  background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
                }}
              />
            </div>
          ))}
          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>
              年級
            </label>
            <select value={grade} onChange={(e) => setGrade(e.target.value)} style={{
              padding: "0.5rem 0.875rem", borderRadius: "0.625rem", border: "1.5px solid var(--color-cream-deep)",
              fontSize: "0.875rem", background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
            }}>
              {["小六上", "小六下", "國一上", "國一下"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1.25rem" }}>LINE 通知設定</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
          {[
            { label: "成績通知", desc: "完成試卷後通知分數", value: notifyScore, setter: setNotifyScore },
            { label: "連續天數里程碑", desc: "達成連續答題里程碑時通知", value: notifyStreak, setter: setNotifyStreak },
            { label: "每週學習摘要", desc: "每週日傳送本週學習報告", value: notifyWeekly, setter: setNotifyWeekly },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0", borderBottom: "1px solid var(--color-cream-deep)" }}>
              <div>
                <div style={{ fontWeight: 600, color: "var(--color-brown)", fontSize: "0.9rem" }}>{item.label}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-brown-muted)" }}>{item.desc}</div>
              </div>
              <button onClick={() => item.setter((v) => !v)} style={{
                width: "3rem", height: "1.625rem", borderRadius: "999px", border: "none", cursor: "pointer",
                background: item.value ? "var(--color-primary)" : "var(--color-cream-deep)",
                position: "relative", transition: "background 0.2s ease",
              }}>
                <div style={{
                  width: "1.25rem", height: "1.25rem", borderRadius: "50%", background: "white",
                  position: "absolute", top: "0.1875rem",
                  left: item.value ? "calc(100% - 1.4375rem)" : "0.1875rem",
                  transition: "left 0.2s ease",
                }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Change password */}
      <div className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 800, color: "var(--color-brown)", fontSize: "1rem", marginBottom: "1.25rem" }}>更改密碼</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {["目前密碼", "新密碼", "確認新密碼"].map((label) => (
            <div key={label}>
              <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-brown-mid)", display: "block", marginBottom: "0.375rem" }}>{label}</label>
              <input type="password" placeholder="••••••••" style={{
                width: "100%", padding: "0.5rem 0.875rem", borderRadius: "0.625rem",
                border: "1.5px solid var(--color-cream-deep)", fontSize: "0.875rem",
                background: "var(--color-cream-warm)", color: "var(--color-brown)", outline: "none",
              }} />
            </div>
          ))}
        </div>
      </div>

      {saved && (
        <div style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "#D1FAE5", color: "#065F46", fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
          ✅ 資料已儲存！
        </div>
      )}

      <button onClick={handleSave} className="btn-primary">💾 儲存變更</button>
    </div>
  );
}
