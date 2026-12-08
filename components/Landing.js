"use client";
import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Form from "./Form";
import VisionBoard from "./VisionBoard";
import { trackVisit } from "./track";

const fade = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { type: "spring", stiffness: 90, damping: 16 } };

function Float({ children, style, bg, delay = 0, rot = 0 }) {
  return (
    <motion.div className="sticker" style={{ background: bg, ...style }}
      initial={{ scale: 0, rotate: rot - 30 }} animate={{ scale: 1, rotate: rot }}
      transition={{ type: "spring", delay: 0.8 + delay, stiffness: 200, damping: 12 }}>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 + delay, ease: "easeInOut" }}>{children}</motion.div>
    </motion.div>
  );
}

export default function Landing() {
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -400]);

  useEffect(() => {
    if (!localStorage.getItem("stube_visited")) {
      localStorage.setItem("stube_visited", "1");
      trackVisit();
    }
  }, []);

  const words = ["Study.", "Chill.", "Co-work.", "Belong."];
  const perks = [
    { e: "☕", t: "Coffee-ish, on tap", d: "Stop paying €3 a pop. One flat sub covers your daily fix and a desk to park at.", c: "var(--butter)" },
    { e: "🛋️", t: "A real third space", d: "Not home, not the library. Couches, long tables, plants, good lighting, zero pressure to order.", c: "var(--mint)" },
    { e: "🫶", t: "Your people", d: "Events, study groups, game nights. Meet students from outside your degree.", c: "var(--lilac)" },
    { e: "📱", t: "Companion app", d: "See who's in, book a group room, join events, and ping your study buddy.", c: "var(--sky)" },
  ];

  return (
    <>
      <motion.div style={{ scaleX: prog, transformOrigin: "0 0", position: "fixed", top: 0, left: 0, right: 0, height: 5, background: "var(--tomato)", zIndex: 50 }} />
      <nav className="nav">
        <span className="logo">stube<span style={{ color: "var(--tomato)" }}>.</span></span>
        <a href="#form" className="btn" style={{ padding: "8px 18px", fontSize: ".95rem" }}>Take the survey</a>
      </nav>

      <header className="hero">
        <motion.div style={{ y: blobY, position: "absolute", right: "-10%", top: "10%", width: 420, height: 420, borderRadius: "50%", background: "var(--lilac)", opacity: .55, filter: "blur(60px)" }} />
        <div className="wrap" style={{ position: "relative", width: "100%" }}>
          <motion.p className="hand" style={{ fontSize: "1.8rem", color: "var(--tomato)", marginBottom: 8 }}
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>student + stube = ✨</motion.p>
          <h1>
            {words.map((w, i) => (
              <motion.span key={w} style={{ display: "block", color: i === 3 ? "var(--tomato)" : undefined }}
                initial={{ opacity: 0, y: 80, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", delay: 0.1 + i * 0.12, stiffness: 100, damping: 14 }}>{w}</motion.span>
            ))}
          </h1>
          <motion.p className="lead" style={{ margin: "28px 0" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
            <b>Stube</b> is a subscription third space for students: a cozy spot to relax, co-work and meet people. One flat price instead of buying five coffees just to sit somewhere.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }} style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#form" className="btn">Tell us what you think →</a>
            <a href="#how" className="btn alt">How it works</a>
          </motion.div>
          <Float bg="var(--butter)" style={{ top: "-4%", right: "8%" }} rot={6}>☕ 5 coffees = €15</Float>
          <Float bg="var(--mint)" style={{ top: "38%", right: "0%" }} delay={.3} rot={-5}>🎧 deep focus zone</Float>
          <Float bg="#fff" style={{ bottom: "-6%", right: "14%" }} delay={.6} rot={4}>🫶 friends included</Float>
        </div>
      </header>

      <div className="marquee"><div>{Array(12).fill("STUDY • CHILL • CO-WORK • MEET PEOPLE • ").join("")}</div></div>

      <section id="how"><div className="wrap">
        <motion.h2 {...fade}>The idea, quickly.</motion.h2>
        <motion.p className="lead" {...fade} style={{ marginBottom: 40 }}>
          Cafés charge you for a seat. Libraries are silent. Home is distracting. Stube is the place in between, open to members, built around community.
        </motion.p>
        <div className="grid3">
          {perks.map((p, i) => (
            <motion.div key={p.t} className="card" style={{ background: p.c }} {...fade} transition={{ ...fade.transition, delay: i * .08 }}
              whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}>
              <div style={{ fontSize: "2.4rem" }}>{p.e}</div>
              <h3 style={{ fontSize: "1.4rem", margin: "10px 0 6px" }}>{p.t}</h3>
              <p style={{ lineHeight: 1.4 }}>{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div></section>

      <VisionBoard />

      <section><div className="wrap">
        <motion.div className="card" {...fade} style={{ background: "var(--ink)", color: "var(--cream)", textAlign: "center", padding: "48px 20px", boxShadow: "6px 6px 0 var(--tomato)" }}>
          <p className="hand" style={{ fontSize: "1.8rem", color: "var(--butter)" }}>the math</p>
          <h2 style={{ marginTop: 6 }}>5 coffees ≈ €15 / week<br />vs. one simple sub.</h2>
          <p className="lead" style={{ margin: "12px auto 0" }}>Same budget. You get a desk, a community and the coffee.</p>
        </motion.div>
      </div></section>

      <section id="form"><div className="wrap" style={{ maxWidth: 640 }}>
        <motion.h2 {...fade}>Would you join? <span className="hand" style={{ color: "var(--tomato)" }}>(be honest)</span></motion.h2>
        <motion.p className="lead" {...fade} style={{ marginBottom: 28 }}>Takes about 60 seconds. No right answers; we're checking if this is worth building.</motion.p>
        <Form />
      </div></section>

      <footer style={{ textAlign: "center", padding: "30px 20px 50px", opacity: .6 }}>made by students, for students · stube</footer>
    </>
  );
}
