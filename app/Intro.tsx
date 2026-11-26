"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Full-screen cinematic boot sequence. Every load opens on an ENTER gate (built for the stage launch); pressing the
// button or the Enter key starts the boot, and only Esc skips it, so a stray keypress on stage can't cut it short.
// Reduced-motion users never see it: the layout's pre-paint script marks <html data-intro="skip"> for them.
//
// Timeline (ms):  0 boot cursor → 900 grid + HUD + chip pixel-assemble → 1600 title decode → 2600 system log + bar
//                 → 4400 glitch → 4700 shutter wipe → 5500 site revealed.

const TITLE = ["AWS STUDENT", "BUILDER GROUP"];
const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXYZ$%&";
const LOG = [
  { text: "mount cloud_modules", status: "ok" },
  { text: "sync core_team --all", status: "ok" },
  { text: "learn && build && innovate", status: "ready" },
];
const T = { assemble: 900, title: 1600, log: 2600, glitch: 4400, exit: 4700, done: 5500 };
const TILES = 64; // 8 x 8 mosaic over the chip logo

type Phase = "gate" | "boot" | "assemble" | "title" | "log" | "glitch" | "exit" | "gone";

/** Scramble-decode: each character cycles random glyphs until its turn, then locks to the real letter. */
function useDecode(text: string, active: boolean, startDelay: number, perChar = 55) {
  const [out, setOut] = useState(() => text.replace(/\S/g, " "));
  useEffect(() => {
    if (!active) return;
    const begin = performance.now() + startDelay;
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = now - begin;
      if (elapsed < 0) { frame = requestAnimationFrame(tick); return; }
      let done = true;
      const next = [...text].map((char, i) => {
        if (char === " ") return " ";
        if (elapsed > i * perChar + 260) return char;
        done = false;
        return elapsed > i * perChar * 0.35 ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : " ";
      }).join("");
      setOut(next);
      if (!done) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, active, startDelay, perChar]);
  return out;
}

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("gate");
  const [entered, setEntered] = useState(false);
  const enterButton = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState(0);
  const finished = useRef(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const reached = (p: Phase) => {
    const order: Phase[] = ["gate", "boot", "assemble", "title", "log", "glitch", "exit", "gone"];
    return order.indexOf(phase) >= order.indexOf(p);
  };
  const line1 = useDecode(TITLE[0], reached("title"), 0);
  const line2 = useDecode(TITLE[1], reached("title"), 320);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    document.documentElement.classList.remove("intro-lock");
    setPhase("gone");
    doneRef.current();
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Gate: lock scrolling and wait for ENTER (button or Enter/Space key).
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "skip") { finishRef.current(); return; }
    root.classList.add("intro-lock");
    enterButton.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setEntered(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); root.classList.remove("intro-lock"); };
  }, []);

  // Boot sequence, started by ENTER.
  useEffect(() => {
    if (!entered) return;
    const root = document.documentElement;
    root.classList.add("intro-lock");
    const finish = () => finishRef.current();
    setPhase("boot");

    const timers = [
      window.setTimeout(() => setPhase("assemble"), T.assemble),
      window.setTimeout(() => setPhase("title"), T.title),
      window.setTimeout(() => setPhase("log"), T.log),
      window.setTimeout(() => setPhase("glitch"), T.glitch),
      window.setTimeout(() => setPhase("exit"), T.exit),
      window.setTimeout(finish, T.done),
    ];
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = now - start;
      setClock(elapsed);
      setProgress(Math.round(Math.min(1, Math.max(0, (elapsed - T.log) / (T.glitch - T.log))) * 100));
      if (elapsed < T.done) frame = requestAnimationFrame(tick);
    });

    // Only Esc skips, so a stray keypress or click on stage can't cut the boot short.
    const skip = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || finished.current) return;
      timers.forEach((timer) => window.clearTimeout(timer));
      cancelAnimationFrame(frame);
      setProgress(100);
      setPhase("exit");
      timers.push(window.setTimeout(finish, T.done - T.exit));
    };
    window.addEventListener("keydown", skip);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", skip);
      root.classList.remove("intro-lock");
    };
  }, [entered]);

  if (phase === "gone") return null;

  const seconds = (clock / 1000).toFixed(2).padStart(5, "0");

  return (
    <div className={`intro is-${phase}${entered ? " is-entered" : ""}`} aria-hidden={phase === "gate" ? undefined : true} role={phase === "gate" ? "dialog" : undefined} aria-label={phase === "gate" ? "Enter the AWS Student Builder Group BVRIT website" : undefined}>
      <div className="intro-gate">
        <div className="gate-logo"><Image src="/sbg-chip.png" alt="" width={679} height={666} priority sizes="200px" /></div>
        <button ref={enterButton} type="button" className="gate-enter" onClick={() => setEntered(true)}>
          <span>Enter</span><i aria-hidden="true">⏎</i>
        </button>
        <p className="gate-hint" aria-hidden="true">press <kbd>enter</kbd> to begin</p>
      </div>
      <div className="intro-grid" />
      <div className="intro-scan" />

      <div className="intro-hud">
        <span className="hud-tl">AWS_SBG::BVRIT</span>
        <span className="hud-tr">SYS.BOOT // v1.0</span>
        <span className="hud-bl">T+{seconds}s</span>
        <span className="hud-br">LEARN.BUILD.INNOVATE</span>
      </div>

      <div className="intro-boot"><span className="intro-prompt">&gt;</span> boot aws_sbg<span className="intro-caret" /></div>

      <div className="intro-stage">
        <div className="intro-logo">
          <Image src="/sbg-chip.png" alt="" width={679} height={666} priority sizes="160px" />
          <div className="intro-mosaic">
            {Array.from({ length: TILES }, (_, i) => <i key={i} style={{ "--t": `${((i * 37 + 11) % TILES) * 11}ms` } as React.CSSProperties} />)}
          </div>
        </div>

        <h2 className="intro-title" data-text={`${TITLE[0]}\n${TITLE[1]}`}>
          <span>{line1}</span>
          <span>{line2}</span>
        </h2>
        <p className="intro-x"><span>×</span> BVRIT</p>

        <div className="intro-sys">
          <ol className="intro-log">
            {LOG.map((line, index) => (
              <li key={line.text} style={{ "--d": `${index * 380}ms`, "--n": line.text.length } as React.CSSProperties}>
                <span className="intro-prompt">&gt;</span>
                <span className="intro-cmd">{line.text}</span>
                <span className="intro-ok">[{line.status}]</span>
              </li>
            ))}
          </ol>
          <div className="intro-bar">
            <div className="intro-bar-fill" style={{ width: `${progress}%` }} />
            <span className="intro-bar-num">{String(progress).padStart(3, "0")}%</span>
          </div>
        </div>
      </div>

      <p className="intro-skip">press esc to skip</p>
      <div className="intro-shutter"><i /><i /><i /><i /><i /><i /></div>
    </div>
  );
}
