"use client";
import { motion } from "framer-motion";

const ink = "#1d1a2f";
const S = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };

function Cat({ x, y, s = 1, c = "#ff9f43", sleep }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      <path d="M26 6 C48 6 50 34 28 30" fill="none" />
      <ellipse cx="0" cy="8" rx="28" ry="17" fill={c} />
      <path d="M-20 -14 L-17 -32 L-5 -20 M20 -14 L17 -32 L5 -20" fill={c} />
      <circle cx="0" cy="-8" r="19" fill={c} />
      <path d="M-20 -14 L-17 -32 L-5 -20 M20 -14 L17 -32 L5 -20" fill={c} stroke="none" />
      {sleep ? <path d="M-10 -9 q4 4 8 0 M4 -9 q4 4 8 0" fill="none" /> : <><circle cx="-7" cy="-9" r="2.2" fill={ink} /><circle cx="7" cy="-9" r="2.2" fill={ink} /></>}
      <path d="M-3 -3 L3 -3 L0 0 Z" fill="#ff7a8a" strokeWidth="1.5" />
    </g>
  );
}
const Laptop = ({ x, y }) => <g {...S} strokeWidth="2.5"><path d={`M${x} ${y} l6 -22 h30 l6 22 z`} fill="#fff" /><rect x={x - 4} y={y} width="52" height="5" rx="2" fill="#c9c9d6" /></g>;
const Person = ({ x, y, c }) => <g {...S}><circle cx={x} cy={y} r="11" fill="#ffd9b0" /><path d={`M${x - 16} ${y + 34} q0 -22 16 -22 q16 0 16 22 z`} fill={c} /></g>;
const Plant = ({ x, y }) => <g {...S}><path d={`M${x} ${y} q-18 -10 -14 -34 q16 8 14 34 M${x} ${y} q18 -14 14 -38 q-16 12 -14 38`} fill="#5ce0b0" /><path d={`M${x - 14} ${y} h28 l-4 22 h-20 z`} fill="#ff5a3c" /></g>;
const Lamp = ({ x, y }) => <g {...S}><path d={`M${x} 0 V${y}`} fill="none" /><path d={`M${x - 16} ${y + 16} q16 -30 32 0 z`} fill="#ffd23f" /></g>;

const scenes = {
  lounge: (<>
    <rect width="300" height="220" fill="#ffe3a3" />
    <rect x="195" y="25" width="75" height="85" rx="6" fill="#bfe8ff" {...S} /><path d="M232 25 V110 M195 67 H270" {...S} fill="none" />
    <Plant x={40} y={150} />
    <rect x="0" y="175" width="300" height="45" fill="#ffb27a" /><ellipse cx="150" cy="195" rx="110" ry="14" fill="#ff5a3c" opacity=".35" />
    <rect x="60" y="105" width="190" height="70" rx="22" fill="#b9a4ff" {...S} /><rect x="45" y="130" width="40" height="55" rx="14" fill="#a28bff" {...S} /><rect x="225" y="130" width="40" height="55" rx="14" fill="#a28bff" {...S} />
    <Cat x={150} y={112} s={1.1} /><Lamp x={120} y={30} />
  </>),
  cowork: (<>
    <rect width="300" height="220" fill="#d9f7ea" />
    <Lamp x={60} y={30} /><Lamp x={150} y={22} /><Lamp x={240} y={30} />
    <Person x={70} y={105} c="#ff5a3c" /><Person x={150} y={105} c="#7cc8ff" /><Person x={230} y={105} c="#b9a4ff" />
    <rect x="15" y="145" width="270" height="16" rx="5" fill="#c98f5a" {...S} /><path d="M40 161 V210 M260 161 V210" {...S} fill="none" />
    <Laptop x={48} y={145} /><Laptop x={126} y={145} /><Laptop x={206} y={145} />
    <rect x="100" y="132" width="16" height="13" rx="3" fill="#fff" {...S} />
  </>),
  view: (<>
    <rect width="300" height="220" fill="#ffd9c2" />
    <rect x="25" y="20" width="250" height="150" rx="10" fill="url(#sky)" {...S} />
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3ff" /><stop offset="1" stopColor="#ffe9b8" /></linearGradient></defs>
    <path d="M25 120 q60 -50 120 -20 t130 -10 V170 H25 z" fill="#7bc77b" {...S} />
    <g {...S} strokeWidth="2.5"><rect x="190" y="68" width="40" height="30" fill="#e07b5a" /><rect x="200" y="52" width="14" height="16" fill="#e07b5a" /><path d="M196 52 l11 -14 l11 14 z" fill="#8a3b2e" /></g>
    <rect x="25" y="125" width="250" height="14" fill="#5aa8ff" />
    <g {...S} strokeWidth="2.5"><rect x="60" y="116" width="190" height="14" fill="#e8b27d" /><path d="M75 130 a18 18 0 0 1 36 0 M118 130 a18 18 0 0 1 36 0 M161 130 a18 18 0 0 1 36 0" fill="#e8b27d" /></g>
    <path d="M150 20 V170 M25 95 H275" {...S} fill="none" />
    <rect x="15" y="168" width="270" height="14" rx="5" fill="#c98f5a" {...S} />
    <Cat x={80} y={150} s={.8} c="#bbb" /><Plant x={235} y={168} />
  </>),
  bar: (<>
    <rect width="300" height="220" fill="#ffd23f" />
    <rect x="30" y="20" width="110" height="60" rx="6" fill="#1d1a2f" {...S} /><text x="40" y="45" fontSize="13" fill="#fff" fontWeight="800" fontFamily="sans-serif">FLAT WHITE ✓</text><text x="40" y="65" fontSize="13" fill="#5ce0b0" fontWeight="800" fontFamily="sans-serif">included w/ Stube</text>
    <g {...S}><rect x="165" y="65" width="90" height="55" rx="8" fill="#c9c9d6" /><rect x="180" y="50" width="60" height="18" rx="5" fill="#ff5a3c" /><circle cx="210" cy="95" r="14" fill="#fff" /></g>
    <rect x="0" y="125" width="300" height="95" fill="#ff5a3c" {...S} />
    <g {...S}><path d="M60 118 h26 l-3 -22 h-20 z" fill="#fff" /><path d="M120 118 h26 l-3 -22 h-20 z" fill="#fff" /><path d="M86 106 q10 0 6 8" fill="none" /></g>
    <Cat x={235} y={138} s={.85} c="#fff" />
    <text x="60" y="185" fontSize="22" fontFamily="cursive" fill="#fff" fontWeight="700">no purchase needed ♥</text>
  </>),
  game: (<>
    <rect width="300" height="220" fill="#2a2550" />
    <path d="M0 22 Q75 55 150 22 T300 22" fill="none" stroke="#ffd23f" strokeWidth="3" />
    {[20, 60, 100, 150, 195, 240, 280].map((x, i) => <circle key={x} cx={x} cy={[26, 38, 40, 22, 40, 38, 26][i]} r="6" fill={["#ff5a3c", "#5ce0b0", "#ffd23f"][i % 3]} />)}
    <Person x={60} y={100} c="#ff5a3c" /><Person x={150} y={92} c="#5ce0b0" /><Person x={240} y={100} c="#b9a4ff" />
    <ellipse cx="150" cy="175" rx="120" ry="30" fill="#c98f5a" {...S} />
    <g {...S} strokeWidth="2"><rect x="115" y="160" width="26" height="36" rx="4" fill="#fff" transform="rotate(-12 128 178)" /><rect x="145" y="160" width="26" height="36" rx="4" fill="#ffd23f" transform="rotate(10 158 178)" /><circle cx="210" cy="172" r="8" fill="#ff5a3c" /><circle cx="90" cy="176" r="8" fill="#7cc8ff" /></g>
    <Cat x={250} y={170} s={.6} c="#ff9f43" />
  </>),
  nook: (<>
    <rect width="300" height="220" fill="#e4dcff" />
    <rect x="20" y="20" width="110" height="140" fill="#c98f5a" {...S} />
    {[45, 80, 115].map((y) => <g key={y}><path d={`M20 ${y} H130`} {...S} fill="none" />{[28, 44, 58, 76, 92, 108].map((x, i) => <rect key={x} x={x} y={y - 24 + (i % 2) * 4} width="12" height={24 - (i % 2) * 4} fill={["#ff5a3c", "#5ce0b0", "#ffd23f", "#7cc8ff", "#b9a4ff", "#fff"][i]} {...S} strokeWidth="2" />)}</g>)}
    <rect x="0" y="175" width="300" height="45" fill="#b9a4ff" />
    <Lamp x={220} y={30} />
    <rect x="165" y="105" width="105" height="75" rx="26" fill="#ff5a3c" {...S} />
    <rect x="150" y="135" width="30" height="45" rx="12" fill="#e24a2e" {...S} /><rect x="255" y="135" width="30" height="45" rx="12" fill="#e24a2e" {...S} />
    <Cat x={217} y={125} s={.95} c="#8a8a9a" sleep />
    <text x="226" y="80" fontSize="14" fill={ink} fontFamily="cursive" fontWeight="700">z z z</text>
  </>),
};

const tiles = [
  { k: "lounge", cap: "the cat lounge", n: "yes there are cats 🐈", r: -3, span: "span 2" },
  { k: "cowork", cap: "long-table co-working", n: "plug in. zone out.", r: 2.5 },
  { k: "view", cap: "window seats, old town vibes", n: "Heidelberg, but cozier", r: -2 },
  { k: "bar", cap: "the coffee bar", n: "no purchase needed", r: 3 },
  { k: "game", cap: "game & social nights", n: "meet your people", r: -2.5, span: "span 2" },
  { k: "nook", cap: "the quiet nook", n: "reading + a nap cat", r: 2 },
];

export default function VisionBoard() {
  return (
    <section style={{ background: "var(--ink)", color: "var(--cream)", borderBlock: "3px solid var(--ink)", overflow: "hidden" }}>
      <div className="wrap">
        <motion.p className="hand" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ fontSize: "1.8rem", color: "var(--butter)" }}>our vision board</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Picture your new favorite spot.</motion.h2>
        <p className="lead" style={{ marginBottom: 40, opacity: .85 }}>A cat café meets study lounge meets co-working space, in the heart of Heidelberg. Relaxed, open, made for students. <i>(Concept illustrations.)</i></p>
        <div className="vb">
          {tiles.map((t, i) => (
            <motion.figure key={t.k} className="polaroid" style={{ gridColumn: t.span }}
              initial={{ opacity: 0, y: 60, rotate: t.r * 3 }} whileInView={{ opacity: 1, y: 0, rotate: t.r }} viewport={{ once: true, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 80, damping: 13, delay: (i % 2) * .1 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 5 }}>
              <span className="tape" />
              <svg viewBox="0 0 300 220" role="img" aria-label={t.cap}>{scenes[t.k]}</svg>
              <figcaption><b className="hand" style={{ fontSize: "1.5rem" }}>{t.cap}</b><br /><span style={{ opacity: .6, fontSize: ".9rem" }}>{t.n}</span></figcaption>
            </motion.figure>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 44 }}>
          {[["🌿 plants everywhere", "var(--mint)"], ["🐈 resident cats", "var(--butter)"], ["📶 fast wifi", "var(--sky)"], ["🎶 lo-fi playlist", "var(--lilac)"], ["🛋️ no pressure to buy", "#fff"]].map(([t, c], i) => (
            <motion.span key={t} className="sticker" style={{ position: "static", background: c, color: ink, transform: `rotate(${i % 2 ? 3 : -3}deg)` }}
              initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: i * .08 }}>{t}</motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
