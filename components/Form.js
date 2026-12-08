"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { submitAnswer } from "./track";

const WANTS = ["🤫 Quiet study", "💻 Co-working", "🎉 Events & socials", "🤝 Meeting new people", "☕ Coffee included", "👥 Group rooms", "📱 Companion app", "🌿 Chill vibes"];
const steps = ["interest", "freq", "price", "model", "wants", "spend", "contact"];

function CostChart({ visits }) {
  const W = 300, H = 170, L = 34, B = 28, T = 12, R = 10, maxX = 16, maxY = 40;
  const x = (v) => L + (v / maxX) * (W - L - R);
  const y = (c) => H - B - (c / maxY) * (H - B - T);
  const flat = 19, hyb = (n) => 6 + 2 * n;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", display: "block" }} role="img" aria-label="Cost per month: flat vs hybrid">
      {[0, 10, 20, 30, 40].map((c) => <g key={c}><line x1={L} x2={W - R} y1={y(c)} y2={y(c)} stroke="#1d1a2f" strokeOpacity=".12" /><text x={L - 6} y={y(c) + 4} fontSize="10" textAnchor="end" fill="#1d1a2f">€{c}</text></g>)}
      {[0, 4, 8, 12, 16].map((v) => <text key={v} x={x(v)} y={H - 10} fontSize="10" textAnchor="middle" fill="#1d1a2f">{v}</text>)}
      <text x={(L + W) / 2} y={H} fontSize="9" textAnchor="middle" fill="#1d1a2f" opacity=".6">visits per month</text>
      <path d={`M${x(0)} ${y(hyb(0))} L${x(16)} ${y(hyb(16))}`} stroke="#5ce0b0" strokeWidth="4" fill="none" strokeLinecap="round" style={{ filter: "drop-shadow(0 2px 0 #1d1a2f)" }} />
      <path d={`M${x(0)} ${y(flat)} L${x(16)} ${y(flat)}`} stroke="#ff5a3c" strokeWidth="4" fill="none" strokeLinecap="round" style={{ filter: "drop-shadow(0 2px 0 #1d1a2f)" }} />
      <circle cx={x(6.5)} cy={y(flat)} r="5" fill="#ffd23f" stroke="#1d1a2f" strokeWidth="2.5" />
      <text x={x(6.5)} y={y(flat) - 10} fontSize="10" textAnchor="middle" fontWeight="700" fill="#1d1a2f">break-even ≈ 6–7 visits</text>
      <text x={W - R} y={y(flat) + 14} fontSize="10" textAnchor="end" fontWeight="700" fill="#ff5a3c">Flat €19</text>
      <text x={x(11.5)} y={y(hyb(11.5)) - 8} fontSize="10" textAnchor="end" fontWeight="700" fill="#14946a">Hybrid €6 + €2/visit</text>
      <line x1={x(visits)} x2={x(visits)} y1={T} y2={H - B} stroke="#1d1a2f" strokeDasharray="4 3" />
    </svg>
  );
}

const VISITS = { "Once a week": 4, "2–3 times a week": 10, "Almost every day": 16, "Only for events": 2 };

function ModelStep({ a, set }) {
  const v = VISITS[a.freq] ?? 8;
  const cheaper = 6 + 2 * v < 19 ? "hybrid" : "flat";
  const opts = [
    { k: "Flat", t: "Flat monthly", price: "€19 / month", d: "Unlimited visits. Simple, predictable.", c: "var(--tomato)", e: "♾️" },
    { k: "Hybrid", t: "Hybrid", price: "€6 + €2 / visit", d: "Small base fee, then pay only when you come.", c: "var(--mint)", e: "🎟️" },
  ];
  return (
    <>
      <div style={{ border: "3px solid var(--ink)", borderRadius: 16, padding: "10px 10px 4px", background: "var(--cream)", marginBottom: 6 }}>
        <CostChart visits={v} />
      </div>
      <p style={{ fontSize: ".85rem", opacity: .7, marginBottom: 14, lineHeight: 1.35 }}>
        At your pace (~{v} visits/month) <b>{cheaper === "hybrid" ? "hybrid" : "flat"}</b> would cost less. Example prices only.
      </p>
      <div className="chips row" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {opts.map((o) => (
          <motion.button type="button" key={o.k} whileTap={{ scale: .96 }} onClick={() => set("model", o.k)}
            className={`chip model ${a.model === o.k ? "on" : ""}`} style={{ borderColor: "var(--ink)" }}>
            <span style={{ fontSize: "1.5rem" }}>{o.e}</span>
            <b style={{ display: "block", fontSize: "1.05rem" }}>{o.t}</b>
            <span style={{ display: "block", fontWeight: 800, color: a.model === o.k ? "var(--ink)" : o.c, margin: "2px 0 4px" }}>{o.price}</span>
            <span style={{ fontSize: ".82rem", fontWeight: 500, lineHeight: 1.3, display: "block" }}>{o.d}</span>
          </motion.button>
        ))}
      </div>
      <button type="button" className={`chip ${a.model === "Neither" ? "on" : ""}`} style={{ marginTop: 12, textAlign: "center" }} onClick={() => set("model", "Neither")}>Neither: I'd rather not pay for this</button>
    </>
  );
}

function Choice({ options, value, onPick, multi }) {
  return (
    <div className="chips">
      {options.map((o) => {
        const on = multi ? value.includes(o) : value === o;
        return (
          <motion.button type="button" key={o} className={`chip ${on ? "on" : ""}`} whileTap={{ scale: .96 }} onClick={() => onPick(o)}>
            {o}
          </motion.button>
        );
      })}
    </div>
  );
}

export default function Form() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [a, setA] = useState({ interest: "", freq: "", model: "", price: 20, wants: [], spend: 15, name: "", email: "" });
  const set = (k, v) => setA((s) => ({ ...s, [k]: v }));
  const toggle = (v) => set("wants", a.wants.includes(v) ? a.wants.filter((x) => x !== v) : [...a.wants, v]);

  const ready = [a.interest, a.freq, true, a.model, a.wants.length > 0, true, true][i];
  const go = (d) => { setDir(d); setI((x) => x + d); };

  async function submit() {
    setBusy(true);
    await submitAnswer(a);
    setDone(true);
  }

  const titles = [
    "If Stube opened near you, would you sign up?",
    "How often would you go?",
    "What would you pay per month?",
    "Which pricing would you rather have?",
    "What matters most to you?",
    "What do you spend on cafés / study spots per week?",
    "Want first dibs? (optional)",
  ];

  if (done) return (
    <motion.div className="card" style={{ background: "var(--mint)", textAlign: "center", padding: 40 }} initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }}>
      <motion.div style={{ fontSize: "4rem" }} animate={{ rotate: [0, 15, -15, 10, 0] }} transition={{ duration: 1 }}>🎉</motion.div>
      <h3 style={{ fontSize: "2rem", margin: "8px 0" }}>Thank you!</h3>
      <p>Your answer helps shape Stube.</p>
    </motion.div>
  );

  return (
    <div className="card">
      <div className="bar" style={{ marginBottom: 22 }}><motion.div animate={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
      <div style={{ minHeight: 360 }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={i} custom={dir}
            initial={{ opacity: 0, x: 50 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 * dir }} transition={{ duration: .22 }}>
            <h3 style={{ fontSize: "1.5rem", marginBottom: 18, lineHeight: 1.15 }}>{titles[i]}</h3>
            {i === 0 && <Choice value={a.interest} onPick={(v) => set("interest", v)} options={["Yes, count me in", "Maybe, depends on price", "Probably not"]} />}
            {i === 1 && <Choice value={a.freq} onPick={(v) => set("freq", v)} options={["Once a week", "2–3 times a week", "Almost every day", "Only for events"]} />}
            {i === 2 && (<>
              <p style={{ fontSize: "3.4rem", fontWeight: 800, textAlign: "center", color: "var(--tomato)" }}>€{a.price}</p>
              <input type="range" min="0" max="80" step="5" value={a.price} onChange={(e) => set("price", +e.target.value)} />
              <p style={{ textAlign: "center", opacity: .6 }}>per month</p>
            </>)}
            {i === 3 && <ModelStep a={a} set={set} />}
            {i === 4 && <><p style={{ marginBottom: 10, opacity: .6 }}>Pick all that apply</p><div className="chips row"><Choice multi value={a.wants} onPick={toggle} options={WANTS} /></div></>}
            {i === 5 && (<>
              <p style={{ fontSize: "3.4rem", fontWeight: 800, textAlign: "center", color: "var(--tomato)" }}>€{a.spend}</p>
              <input type="range" min="0" max="60" step="1" value={a.spend} onChange={(e) => set("spend", +e.target.value)} />
              <p style={{ textAlign: "center", opacity: .6 }}>per week</p>
            </>)}
            {i === 6 && (
              <div style={{ display: "grid", gap: 12 }}>
                <input type="text" placeholder="Name" value={a.name} onChange={(e) => set("name", e.target.value)} />
                <input type="email" placeholder="Email (for early access)" value={a.email} onChange={(e) => set("email", e.target.value)} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
        <button className="btn alt" style={{ visibility: i ? "visible" : "hidden" }} onClick={() => go(-1)}>← Back</button>
        {i < steps.length - 1
          ? <button className="btn" disabled={!ready} onClick={() => go(1)}>Next →</button>
          : <button className="btn" disabled={busy} onClick={submit}>Send it 🚀</button>}
      </div>
    </div>
  );
}
