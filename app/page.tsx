"use client";

import { useState } from "react";

interface Result {
  point: string;
  simple: string;
  kakao: string;
}

const TARGETS = [
  { key: "부모님",   emoji: "👨‍👩‍👧", label: "부모님" },
  { key: "초등학생", emoji: "🧒",    label: "초등학생" },
  { key: "비전공자", emoji: "👤",    label: "비전공자" },
  { key: "어르신",   emoji: "👴",    label: "어르신" },
];

const EXAMPLES = [
  "구독 취소는 완료되었으나 환불은 제공되지 않습니다.",
  "본 계약은 을의 귀책사유로 인한 해지 시 위약금이 발생합니다.",
  "해당 증상은 과호흡으로 인한 말초혈관 수축 반응입니다.",
  "Wi-Fi 연결은 되어 있으나 인터넷 액세스가 없습니다.",
  "이 앱은 알림 권한이 없어 백그라운드 실행이 제한됩니다.",
];

export default function Home() {
  const [text, setText]       = useState("");
  const [target, setTarget]   = useState("부모님");
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState<Result | null>(null);
  const [copied, setCopied]   = useState<"simple" | "kakao" | null>(null);

  async function handleSubmit() {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res  = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim(), target }),
      });
      setResult(await res.json());
    } catch {
      alert("오류가 발생했어요. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  function copy(type: "simple" | "kakao", val: string) {
    navigator.clipboard.writeText(val);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <main style={{ maxWidth: 480, margin: "0 auto", padding: "32px 16px 80px" }}>

      {/* 헤더 */}
      <div style={{ marginBottom: 28 }}>
        <span className="tag" style={{ marginBottom: 10, display: "inline-flex" }}>💬 쉽게말해줘</span>
        <h1 style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.4, color: "white", margin: "8px 0 0", textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>
          어려운 말,<br />
          <span style={{ color: "#FFD166" }}>엄마도 이해하는 문장으로.</span>
        </h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.6 }}>
          계약서 · 병원 설명 · 오류 메시지 · 공문서<br />뭐든 붙여넣으면 쉽게 풀어줄게요.
        </p>
      </div>

      {/* 입력 카드 */}
      <div className="card animate-in" style={{ marginBottom: 14 }}>

        <div className="card-header">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.4)", marginBottom: 3 }}>TRANSLATE REQUEST</div>
              <div style={{ fontSize: 15, fontWeight: 900, color: "white" }}>어려운 말 붙여넣기</div>
            </div>
            <div style={{ fontSize: 28 }}>🔍</div>
          </div>
        </div>

        <div className="card-body">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            {/* 텍스트 입력 */}
            <div>
              <div className="label">이해 안 되는 내용</div>
              {/* 예시 태그 */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, margin: "8px 0" }}>
                {EXAMPLES.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setText(ex)}
                    style={{
                      fontSize: 10, fontWeight: 600, padding: "4px 9px", borderRadius: 20,
                      border: "1.5px solid #d0ddf0", background: "#f4f7ff",
                      color: "#5a7090", cursor: "pointer", transition: "all 0.15s",
                      maxWidth: "100%", textAlign: "left", lineHeight: 1.4,
                    }}
                  >
                    {ex.length > 22 ? ex.slice(0, 22) + "…" : ex}
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                placeholder="계약서, 병원 설명, 오류 메시지, 공문서 등 뭐든 붙여넣으세요."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            {/* 대상 선택 */}
            <div>
              <div className="label">누구한테 설명할 건가요?</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
                {TARGETS.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTarget(t.key)}
                    className={`target-btn${target === t.key ? " active" : ""}`}
                  >
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{t.emoji}</div>
                    <div>{t.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        className="btn-primary"
        onClick={handleSubmit}
        disabled={loading || !text.trim()}
        style={{ marginBottom: 16 }}
      >
        {loading ? <><span className="spinner" />설명 만드는 중…</> : "💬 쉽게 설명해줘"}
      </button>

      {/* 결과 */}
      {result && (
        <div className="card animate-in" style={{ marginBottom: 14 }}>

          <div className="card-header">
            <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>RESULT · {target}용</div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(255,209,102,0.18)", border: "1px solid rgba(255,209,102,0.4)",
              borderRadius: 20, padding: "6px 14px",
            }}>
              <span style={{ fontSize: 14 }}>💡</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#FFD166" }}>{result.point}</span>
            </div>
          </div>

          <div className="card-body">

            {/* 쉬운 설명 */}
            <div style={{ marginBottom: 16 }}>
              <div className="label">쉬운 설명</div>
              <div style={{
                marginTop: 8, padding: "14px 16px",
                background: "#f4f7ff", borderRadius: 12,
                border: "1.5px solid #d8e4f8",
                fontSize: 14, color: "#1A1F36", lineHeight: 1.75, fontWeight: 500,
              }}>
                {result.simple}
              </div>
              <button
                className={`btn-copy${copied === "simple" ? " copied" : ""}`}
                style={{ marginTop: 8 }}
                onClick={() => copy("simple", result.simple)}
              >
                {copied === "simple" ? "✓ 복사됨" : "📋 복사하기"}
              </button>
            </div>

            <div className="divider">카카오톡으로 보낼 때</div>

            {/* 카톡 메시지 */}
            <div>
              <div style={{
                padding: "14px 16px",
                background: "#fffbe6", borderRadius: 12,
                border: "1.5px solid #ffe58a",
                fontSize: 14, color: "#1A1F36", lineHeight: 1.75,
              }}>
                {result.kakao}
              </div>
              <button
                className={`btn-copy${copied === "kakao" ? " copied" : ""}`}
                style={{ marginTop: 8 }}
                onClick={() => copy("kakao", result.kakao)}
              >
                {copied === "kakao" ? "✓ 복사됨" : "💛 카톡 문장 복사"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 다시 하기 */}
      {result && (
        <button className="btn-ghost" onClick={() => { setResult(null); setText(""); }}>
          ↩ 다른 내용 설명하기
        </button>
      )}

    </main>
  );
}
