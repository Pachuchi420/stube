"use client";
import { useEffect, useState } from "react";

export default function Results() {
  const [d, setD] = useState(null);
  useEffect(() => {
    const load = () => fetch("/api/stats").then((r) => r.json()).then(setD).catch(() => setD({ offline: true }));
    load(); const t = setInterval(load, 3000); return () => clearInterval(t);
  }, []);
  if (!d) return <div className="wrap" style={{ padding: 40 }}>Loading…</div>;
  if (d.offline) return <div className="wrap" style={{ padding: 40 }}><h2>Results live in your Google Sheet 📊</h2><p className="lead">This hosted page has no server. Open the sheet to see answers, or run <code>npm run dev</code> locally for the dashboard.</p></div>;
  const rs = d.responses, n = rs.length;
  const yes = rs.filter((r) => r.interest.startsWith("Yes")).length;
  const maybe = rs.filter((r) => r.interest.startsWith("Maybe")).length;
  const rate = d.visits ? (yes / d.visits) * 100 : 0;
  const avg = (k) => (n ? Math.round(rs.reduce((s, r) => s + r[k], 0) / n) : 0);
  const wants = {}; rs.forEach((r) => r.wants.forEach((w) => (wants[w] = (wants[w] || 0) + 1)));
  const mc = (k) => rs.filter((r) => r.model === k).length;
  const top = Object.entries(wants).sort((a, b) => b[1] - a[1]);
  const Stat = ({ l, v, c }) => <div className="card" style={{ background: c }}><p style={{ opacity: .7 }}>{l}</p><p style={{ fontSize: "2.6rem", fontWeight: 800 }}>{v}</p></div>;
  return (
    <div className="wrap" style={{ padding: "40px 20px" }}>
      <h2>Results 📊</h2>
      <div className="grid3" style={{ margin: "20px 0" }}>
        <Stat l="# of yeses" v={yes} c="var(--mint)" />
        <Stat l="Maybe" v={maybe} c="var(--butter)" />
        <Stat l="Responses / visitors" v={`${n} / ${d.visits}`} c="#fff" />
        <Stat l="Avg. willing price" v={`€${avg("price")}`} c="var(--lilac)" />
        <Stat l="Prefer Flat / Hybrid / Neither" v={`${mc("Flat")} / ${mc("Hybrid")} / ${mc("Neither")}`} c="var(--tomato)" />
        <Stat l="Avg. weekly café spend" v={`€${avg("spend")}`} c="var(--sky)" />
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <p>Yes-rate vs. 10% target: <b>{rate.toFixed(1)}%</b> {rate >= 10 ? "✅ hypothesis validated" : "⏳ not there yet"}</p>
        <div className="bar" style={{ marginTop: 10 }}><div style={{ width: `${Math.min(100, rate * 10)}%`, background: rate >= 10 ? "var(--mint)" : "var(--tomato)" }} /></div>
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 10 }}>What people want</h3>
        {top.map(([w, c]) => <p key={w}>{w}: <b>{c}</b></p>)}
      </div>
      <div className="card"><h3 style={{ marginBottom: 10 }}>Signups</h3>
        {rs.filter((r) => r.email).map((r, i) => <p key={i}>{r.name || "—"} · {r.email} · {r.interest}</p>)}
      </div>
    </div>
  );
}
