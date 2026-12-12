"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import RoseWindow from "./RoseWindow";
import { AREAS, SCALE, TOTAL, band, bandIx, reviewYear, score, type Answers } from "@/lib/survey";

type State = { a: Answers; step: number; view: "quiz" | "result" };

// Answers are kept only in this browser's localStorage; nothing is sent anywhere.
const KEY = "clc-v3";
const EMPTY: State = { a: {}, step: 0, view: "quiz" };

// Revelation 3 word for each overall band: Cold, Lukewarm, Hot.
const WORD = [
  {
    verse: "Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.",
    ref: "Revelation 3:20",
    text: "Your faith may have grown cold this year. Be honest about it, but don’t lose heart. Jesus has not walked away. He is still standing at the door and knocking. All it takes is to hear his voice and open the door.",
  },
  {
    verse: "I know thy works, that thou art neither cold nor hot: I would thou wert cold or hot.",
    ref: "Revelation 3:15",
    text: "Your answers show a faith that is lukewarm: neither cold nor fully on fire. Jesus spoke strongly to the church in Laodicea because he loved them. His call is the same for you: be zealous therefore, and repent (Revelation 3:19).",
  },
  {
    verse: "As many as I love, I rebuke and chasten: be zealous therefore, and repent.",
    ref: "Revelation 3:19",
    text: "Your faith was hot this year, with real zeal across your Christian life. Laodicea thought it was rich and needed nothing (Revelation 3:17), so stay humble, keep examining yourself, and keep your heart open to Jesus.",
  },
];

export default function Survey() {
  const [st, setSt] = useState<State>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  const appRef = useRef<HTMLElement>(null);

  // Load saved answers after mount (localStorage is browser-only).
  useEffect(() => {
    setYear(reviewYear());
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && s.a) {
        if (s.view === "result" && Object.keys(s.a).length < TOTAL) s.view = "quiz";
        setSt(s);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch {}
  }, [st, loaded]);

  const toTop = () => appRef.current?.scrollIntoView({ block: "start" });
  const Y = year ?? new Date().getFullYear();

  return (
    <>
      <header className="band">
        <div className="in">
          {/* Your logo and name go here, e.g. <img src="/logo.png" alt="Your name" height={48} /> (put the file in /public) */}
          <h1>Your {year ?? ""} faith year in review</h1>
          <div className="intro">
            <blockquote className="hv">
              Examine yourselves, whether ye be in the faith; prove your own selves.
              <cite>2 Corinthians 13:5</cite>
            </blockquote>
            <p>
              Take a few minutes to examine your Christian life this year. There are 21 questions across seven areas,
              and it takes about five minutes. Answer honestly before God. Your answers stay private on this device.
            </p>
          </div>
        </div>
      </header>
      <main className="band">
        <section id="app" ref={appRef} aria-live="polite">
          {st.view === "result" ? (
            <Result st={st} Y={Y} msg={msg} setMsg={setMsg} onRetake={() => { setSt(EMPTY); setMsg(""); toTop(); }} />
          ) : (
            <Quiz
              st={st}
              onAnswer={(k, v) => setSt((s) => ({ ...s, a: { ...s.a, [k]: v } }))}
              onBack={() => setSt((s) => ({ ...s, step: s.step - 1 }))}
              onNext={() => {
                setSt((s) => (s.step < AREAS.length - 1 ? { ...s, step: s.step + 1 } : { ...s, view: "result" }));
                toTop();
              }}
            />
          )}
        </section>
        <aside className="side">
          <RoseWindow answers={st.a} />
          <ul className="legend">
            {AREAS.map((d) => {
              const p = score(d, st.a);
              return (
                <li key={d.id}>
                  <span className="dot" style={{ background: d.c }} />
                  {d.name}
                  <b>{p == null ? "–" : `${p}%`}</b>
                </li>
              );
            })}
          </ul>
          <p className="note">Each pane is one question. The brighter the glass, the stronger your answer. Seven areas, three questions each.</p>
        </aside>
      </main>
      <footer className="band">
        This is a tool for self-examination, not a measure of salvation or of your worth to God. Your result reflects
        this one year only, and every new year is a fresh start. Scripture quotations are from the King James Version.
      </footer>
    </>
  );
}

function Quiz({ st, onAnswer, onBack, onNext }: {
  st: State;
  onAnswer: (key: string, v: number) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const d = AREAS[st.step];
  const done = d.q.every((_, i) => st.a[d.id + i]);
  const last = st.step === AREAS.length - 1;
  const total = Object.keys(st.a).length;
  const c = { ["--c" as string]: d.c } as React.CSSProperties;
  return (
    <>
      <div className="prog" aria-hidden="true">
        {AREAS.map((x) => (
          <i key={x.id} className={x.q.every((_, i) => st.a[x.id + i]) ? "on" : ""} style={{ ["--c" as string]: x.c } as React.CSSProperties} />
        ))}
      </div>
      <div className="step" style={c}>
        <p className="lab">Area {st.step + 1} of {AREAS.length}</p>
        <h2>{d.name}</h2>
        <p className="lede">{d.lede} Rate each one honestly, from Poor to Very strong.</p>
        {d.q.map((q, i) => {
          const name = d.id + i;
          return (
            <fieldset className="q" key={name}>
              <legend>{q}</legend>
              <div className="opts">
                {SCALE.map((s, j) => (
                  <Fragment key={s}>
                    <input type="radio" name={name} id={`${name}-${j + 1}`} value={j + 1} checked={st.a[name] === j + 1} onChange={() => onAnswer(name, j + 1)} />
                    <label htmlFor={`${name}-${j + 1}`}>{s}</label>
                  </Fragment>
                ))}
              </div>
            </fieldset>
          );
        })}
        <div className="nav">
          <button onClick={onBack} disabled={!st.step}>Back</button>
          <button className="pri" onClick={onNext} disabled={!done}>{last ? "See my result" : "Next"}</button>
          <span className="hint">{done ? "" : "Answer all three to continue · "}{total} of {TOTAL} answered</span>
        </div>
      </div>
    </>
  );
}

function Result({ st, Y, msg, setMsg, onRetake }: {
  st: State;
  Y: number;
  msg: string;
  setMsg: (m: string) => void;
  onRetake: () => void;
}) {
  const sc = AREAS.map((d) => ({ d, p: score(d, st.a) ?? 0 }));
  const all = Math.round(sc.reduce((x, y) => x + y.p, 0) / sc.length);
  const bi = bandIx(all);
  const sorted = sc.slice().sort((a, b) => b.p - a.p);
  const top = sorted[0], low = sorted[sorted.length - 1], low2 = sorted[sorted.length - 2];
  const even = top.p - low.p < 10;
  const weak: string[] = [];
  AREAS.forEach((d) => d.s.forEach((x, i) => { if (st.a[d.id + i] <= 1) weak.push(x); }));
  const w = WORD[bi];

  const copy = () => {
    const txt = `My faith year ${Y}: ${band(all)} (${all}%)\n` + sc.map(({ d, p }) => `${d.name}: ${p}% (${band(p)})`).join("\n");
    navigator.clipboard.writeText(txt).then(
      () => setMsg("Copied"),
      () => setMsg("Copy was blocked. Select the scores above instead."),
    );
  };

  return (
    <div className="res">
      <p className="lab">Your faith in {Y}</p>
      <div className="big"><h2>{band(all)}</h2><span className="pct">{all}%</span></div>
      <p>{w.text}</p>
      <blockquote className="verse">{w.verse}<cite>{w.ref}</cite></blockquote>
      <div className="pair">
        <div className="card">
          <span className="lab">{even ? "Fairly even across areas" : "Your strongest area this year"}</span>
          <h3>{top.d.name}</h3>
          <p>{top.p}% &middot; {band(top.p)}. Thank God for this and keep it burning.</p>
        </div>
        <div className="card">
          <span className="lab">Where to grow next year</span>
          <h3>{low.d.name}</h3>
          <p>{low.p}% &middot; {band(low.p)}. A good place to focus as the new year begins.</p>
        </div>
      </div>
      <div className="plan">
        <h3>Christ&rsquo;s counsel for {Y + 1}</h3>
        <p style={{ margin: "0 0 10px", color: "#f1dbe3" }}>
          &ldquo;I counsel thee to buy of me gold tried in the fire &hellip; and white raiment &hellip; and anoint thine eyes with eyesalve, that thou mayest see.&rdquo; Revelation 3:18
        </p>
        <ol>
          <li><b>Gold tried in the fire, a faith that&rsquo;s real:</b> {low.d.t[bandIx(low.p)]}</li>
          <li><b>White raiment, a life that shows Christ:</b> {low2.d.t[bandIx(low2.p)]}</li>
          <li>
            <b>Eyesalve, seeing yourself clearly:</b>{" "}
            {weak.length ? `Bring the areas you rated Poor to God in prayer: ${weak.join(", ")}. ` : ""}
            Share this result with a pastor or mentor, and examine yourself again in three months.
          </li>
        </ol>
      </div>
      <h3 style={{ fontSize: 26, marginTop: 26 }}>Your year, area by area</h3>
      <ul className="rows">
        {sc.map(({ d, p }) => (
          <li key={d.id} style={{ ["--c" as string]: d.c } as React.CSSProperties}>
            <div className="rh">
              <span className="dot" style={{ background: d.c }} />
              <strong>{d.name}</strong>
              <span className="tag">{band(p)}</span>
              <span className="n">{p}%</span>
            </div>
            <div className="bar"><i style={{ width: `${Math.max(p, 2)}%` }} /></div>
            <p>{d.t[bandIx(p)]}</p>
            <blockquote className="verse" style={{ fontSize: 16, margin: "10px 0 0" }}>{d.v[0]}<cite>{d.v[1]}</cite></blockquote>
          </li>
        ))}
      </ul>
      {bi > 0 && (
        <blockquote className="verse">
          Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.
          <cite>Revelation 3:20</cite>
        </blockquote>
      )}
      <div className="nav">
        <button className="pri" onClick={copy}>Copy my summary</button>
        <button onClick={onRetake}>Start over</button>
        <span className="copied">{msg}</span>
      </div>
      <p className="note">Bands: below 40% cold, 40 to 69% lukewarm, 70% and up hot. Nothing is sent anywhere; your answers stay in this browser.</p>
    </div>
  );
}
