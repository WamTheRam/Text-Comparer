import { useState, useRef, useCallback, useEffect } from "react";

const COLORS = {
  bg: "#0e0e10",
  panel: "#17171a",
  border: "#2a2a2e",
  borderHover: "#3a3a40",
  text: "#e8e8e8",
  muted: "#6b6b70",
  green: "#4ade80",
  greenDim: "#1a3a25",
  greenText: "#86efac",
  red: "#f87171",
  redDim: "#3a1a1a",
  redText: "#fca5a5",
  accent: "#22c55e",
};

const S = {
  app: {
    minHeight: "100vh",
    background: COLORS.bg,
    color: COLORS.text,
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    display: "flex",
    flexDirection: "column",
    padding: "0",
  },
  header: {
    padding: "14px 24px",
    borderBottom: `1px solid ${COLORS.border}`,
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: COLORS.panel,
  },
  logo: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: COLORS.accent,
    flexShrink: 0,
  },
  title: {
    fontSize: 13,
    fontWeight: 500,
    color: COLORS.muted,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  panels: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    flex: 1,
    gap: 0,
    minHeight: 320,
  },
  panelWrap: (side) => ({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    borderRight: side === "left" ? `1px solid ${COLORS.border}` : "none",
    minHeight: 320,
  }),
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 14px",
    borderBottom: `1px solid ${COLORS.border}`,
    background: COLORS.panel,
    gap: 8,
  },
  panelName: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: 500,
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  uploadBtn: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    padding: "3px 8px",
    background: "transparent",
    border: `1px solid ${COLORS.border}`,
    borderRadius: 4,
    color: COLORS.muted,
    fontSize: 11,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "border-color 0.15s, color 0.15s",
  },
  textarea: {
    flex: 1,
    background: COLORS.bg,
    border: "none",
    outline: "none",
    color: COLORS.text,
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    fontSize: 13,
    lineHeight: 1.7,
    padding: "14px 16px",
    resize: "none",
    minHeight: 280,
  },
  divider: {
    padding: "10px 24px",
    borderTop: `1px solid ${COLORS.border}`,
    borderBottom: `1px solid ${COLORS.border}`,
    background: COLORS.panel,
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  compareBtn: {
    padding: "6px 18px",
    background: COLORS.accent,
    border: "none",
    borderRadius: 4,
    color: "#0a1a0f",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    transition: "opacity 0.15s",
  },
  clearBtn: {
    padding: "6px 14px",
    background: "transparent",
    border: `1px solid ${COLORS.border}`,
    borderRadius: 4,
    color: COLORS.muted,
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  hint: {
    fontSize: 11,
    color: COLORS.muted,
    marginLeft: "auto",
  },
  results: {
    padding: "20px 24px",
    background: COLORS.bg,
  },
  statsRow: {
    display: "flex",
    gap: 16,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  stat: (color) => ({
    background: COLORS.panel,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 6,
    padding: "8px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 2,
  }),
  statVal: (color) => ({
    fontSize: 22,
    fontWeight: 700,
    color: color,
    lineHeight: 1.2,
  }),
  statLabel: {
    fontSize: 10,
    color: COLORS.muted,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  section: (which) => ({
    marginBottom: 16,
  }),
  sectionHead: (which) => ({
    fontSize: 10,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: which === "only-a" ? COLORS.green : which === "only-b" ? COLORS.red : COLORS.muted,
    marginBottom: 6,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: 6,
  }),
  dot: (which) => ({
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: which === "only-a" ? COLORS.accent : which === "only-b" ? COLORS.red : COLORS.muted,
    flexShrink: 0,
  }),
  lineList: {
    background: COLORS.panel,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 6,
    overflow: "hidden",
    maxHeight: 280,
    overflowY: "auto",
  },
  line: (which) => ({
    padding: "3px 14px",
    fontSize: 12,
    lineHeight: 1.8,
    borderBottom: `1px solid ${which === "only-a" ? COLORS.greenDim : which === "only-b" ? COLORS.redDim : COLORS.border}`,
    background: which === "only-a" ? COLORS.greenDim : which === "only-b" ? COLORS.redDim : "transparent",
    color: which === "only-a" ? COLORS.greenText : which === "only-b" ? COLORS.redText : COLORS.muted,
    display: "flex",
    alignItems: "center",
    gap: 8,
  }),
  linePrefix: (which) => ({
    color: which === "only-a" ? COLORS.accent : which === "only-b" ? COLORS.red : COLORS.muted,
    fontWeight: 700,
    userSelect: "none",
    width: 10,
    flexShrink: 0,
  }),
  emptyResult: {
    padding: "32px 0",
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 12,
  },
};

function Panel({ label, value, onChange, onFile, side }) {
  const fileRef = useRef();
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback((e) => {
  e.preventDefault();
  setDragging(false);

  const file = e.dataTransfer.files[0];

  if (file && file.name.endsWith(".txt")) {
    readFile(file);
  }
}, []);

  const readFile = (file) => {
    const reader = new FileReader();
    reader.onload = (ev) => onFile(file.name, ev.target.result);
    reader.readAsText(file);
  };

  return (
    <div
    style={{
      ...S.panelWrap(side),
      border: dragging
        ? `2px dashed ${COLORS.accent}`
        : side === "left"
        ? `1px solid ${COLORS.border}`
        : "none",
      background: dragging ? "#112015" : undefined,
      transition: "all 0.15s ease",
    }}
    onDragEnter={(e) => {
      e.preventDefault();
      setDragging(true);
    }}
    onDragLeave={(e) => {
      e.preventDefault();
      setDragging(false);
    }}
    onDragOver={(e) => e.preventDefault()}
    onDrop={handleDrop}
  >
      <div style={S.panelHeader}>
        <span style={S.panelName}>{label}</span>
        <input
          ref={fileRef}
          type="file"
          accept=".txt"
          style={{ display: "none" }}
          onChange={(e) => e.target.files[0] && readFile(e.target.files[0])}
        />
        <button
          style={S.uploadBtn}
          onClick={() => fileRef.current.click()}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = COLORS.accent;
            e.currentTarget.style.color = COLORS.green;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = COLORS.border;
            e.currentTarget.style.color = COLORS.muted;
          }}
        >
          <i className="ti ti-upload" aria-hidden="true" style={{ fontSize: 13 }}></i>
          .txt
        </button>
      </div>
      {dragging && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "rgba(0,0,0,0.45)",
      color: COLORS.accent,
      fontSize: 24,
      fontWeight: "bold",
      pointerEvents: "none",
      zIndex: 10,
    }}
  >
    📄 Drop .txt here
  </div>
)}
      <textarea
        style={S.textarea}
        placeholder={`paste text here — or drop a .txt file`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}

export default function App() {
  const [textA, setTextA] = useState("");
  const [nameA, setNameA] = useState("file 1");
  const [textB, setTextB] = useState("");
  const [nameB, setNameB] = useState("file 2");
  const [result, setResult] = useState(null);

  const compare = () => {
    const toLines = (t) =>
      new Set(
        t
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
      );

    const setA = toLines(textA);
    const setB = toLines(textB);

    const onlyA = [...setA].filter((l) => !setB.has(l)).sort();
    const onlyB = [...setB].filter((l) => !setA.has(l)).sort();
    const common = [...setA].filter((l) => setB.has(l)).sort();

    setResult({ onlyA, onlyB, common });
  };

  const clear = () => {
    setTextA("");
    setTextB("");
    setNameA("file 1");
    setNameB("file 2");
    setResult(null);
  };

  return (
    <div style={S.app}>
      <h2 className="sr-only">Text comparison tool — paste or upload two text files to diff their lines</h2>

      <div style={S.header}>
        <div style={S.logo} />
        <span style={S.title}>compare</span>
      </div>

      <div style={S.panels}>
        <Panel
          side="left"
          label={nameA}
          value={textA}
          onChange={setTextA}
          onFile={(name, text) => { setNameA(name); setTextA(text); }}
        />
        <Panel
          side="right"
          label={nameB}
          value={textB}
          onChange={setTextB}
          onFile={(name, text) => { setNameB(name); setTextB(text); }}
        />
      </div>

      <div style={S.divider}>
        <button style={S.compareBtn} onClick={compare}>
          compare
        </button>
        <button style={S.clearBtn} onClick={clear}>
          clear
        </button>
        <span style={S.hint}>lines are compared trimmed · order-independent</span>
      </div>

      {result && (
        <div style={S.results}>
          <div style={S.statsRow}>
            <div style={S.stat(COLORS.green)}>
              <span style={S.statVal(COLORS.accent)}>{result.onlyA.length}</span>
              <span style={S.statLabel}>only in {nameA}</span>
            </div>
            <div style={S.stat(COLORS.red)}>
              <span style={S.statVal(COLORS.red)}>{result.onlyB.length}</span>
              <span style={S.statLabel}>only in {nameB}</span>
            </div>
            <div style={S.stat()}>
              <span style={S.statVal(COLORS.muted)}>{result.common.length}</span>
              <span style={S.statLabel}>matching</span>
            </div>
          </div>

          {result.onlyA.length === 0 && result.onlyB.length === 0 ? (
            <div style={S.emptyResult}>
              <i className="ti ti-check" aria-hidden="true" style={{ fontSize: 20, color: COLORS.accent, display: "block", marginBottom: 6 }}></i>
              identical — {result.common.length} lines match exactly
            </div>
          ) : (
            <>
              {result.onlyA.length > 0 && (
                <div style={S.section("only-a")}>
                  <div style={S.sectionHead("only-a")}>
                    <div style={S.dot("only-a")} />
                    only in {nameA}
                  </div>
                  <div style={S.lineList}>
                    {result.onlyA.map((line, i) => (
                      <div key={i} style={S.line("only-a")}>
                        <span style={S.linePrefix("only-a")}>+</span>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.onlyB.length > 0 && (
                <div style={S.section("only-b")}>
                  <div style={S.sectionHead("only-b")}>
                    <div style={S.dot("only-b")} />
                    only in {nameB}
                  </div>
                  <div style={S.lineList}>
                    {result.onlyB.map((line, i) => (
                      <div key={i} style={S.line("only-b")}>
                        <span style={S.linePrefix("only-b")}>−</span>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.common.length > 0 && (
                <div style={S.section("common")}>
                  <div style={S.sectionHead("common")}>
                    <div style={S.dot("common")} />
                    shared — {result.common.length} lines
                  </div>
                  <div style={S.lineList}>
                    {result.common.map((line, i) => (
                      <div key={i} style={S.line("common")}>
                        <span style={S.linePrefix("common")}>=</span>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
