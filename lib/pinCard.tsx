// Shared vertical Pinterest card (1000x1500) used by the tip pins.
export function PinCard(props: { label: string; title: string; body?: string; list?: string[]; palette?: string[]; footer: string; dark?: boolean }) {
  const { label, title, body, list, palette, footer, dark } = props;
  const fg = dark ? "#FFFFFF" : "#1A1A1A", accent = dark ? "#C9A96E" : "#8A6030", soft = dark ? "#E6DFD4" : "#4A4540";
  const tSize = title.length > 70 ? 64 : title.length > 45 ? 78 : title.length > 26 ? 92 : 108;
  const bSize = body && body.length > 260 ? 32 : body && body.length > 150 ? 36 : 42;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: dark ? "#1A1A1A" : "#F3EFE7", color: fg }}>
      {palette ? <div style={{ display: "flex", height: 220 }}>{palette.map((c) => <div key={c} style={{ display: "flex", flex: 1, background: c }} />)}</div> : null}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "72px 72px 64px" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: accent, fontWeight: 700 }}>{label.toUpperCase()}</div>
        <div style={{ display: "flex", fontSize: tSize, lineHeight: 1.05, marginTop: 32 }}>{title}</div>
        {body ? <div style={{ display: "flex", fontSize: bSize, color: soft, marginTop: 44, lineHeight: 1.38 }}>{body}</div> : null}
        {list ? <div style={{ display: "flex", flexDirection: "column", marginTop: 40 }}>{list.map((x) => <div key={x} style={{ display: "flex", fontSize: 34, color: soft, marginTop: 18, lineHeight: 1.3 }}>{`— ${x}`}</div>)}</div> : null}
        <div style={{ display: "flex", flex: 1 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `2px solid ${dark ? "#3A3530" : "#D8CFC2"}`, paddingTop: 28 }}>
          <div style={{ display: "flex", fontSize: 40 }}>RunwayTwin</div>
          <div style={{ display: "flex", fontSize: 28, color: accent }}>{footer}</div>
        </div>
      </div>
    </div>
  );
}
export const firstSentence = (s: string) => { const m = s.match(/^(.+?[.!?])\s+(.*)$/); return m ? [m[1], m[2]] : [s, ""]; };
