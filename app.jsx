const { useState, useEffect } = React;

// ── persistence ──────────────────────────────────────────────────────────────
const STORE_KEY = "homegym.sets.v1";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
}

// ── small set-tracker dots ─────────────────────────────────────────────────────
function SetDots({ total, done, color, onSet }) {
  if (!total) return null;
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < done;
        return (
          <button
            key={i}
            onClick={() => onSet(i + 1 === done ? i : i + 1)}
            aria-label={`Set ${i + 1}`}
            style={{
              width: 30, height: 30, flexShrink: 0,
              borderRadius: 8, cursor: "pointer",
              fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700,
              border: filled ? `1px solid ${color}` : "1px solid #3a3d52",
              background: filled ? color : "#1a1c28",
              color: filled ? "#0c0d14" : "#c5c2d8",
              transition: "all 0.15s",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {filled ? "✓" : i + 1}
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [phase, setPhase] = useState(0);
  const [day, setDay] = useState("Monday");
  const [tab, setTab] = useState("workout");
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => { saveProgress(progress); }, [progress]);

  const P = PHASES[phase];
  const D = P.days[day];
  const c = P.color;

  const keyFor = (i) => `${P.id}|${day}|${i}`;
  const setDone = (i, n) => setProgress((prev) => ({ ...prev, [keyFor(i)]: n }));
  const resetDay = () => setProgress((prev) => {
    const next = { ...prev };
    D.exercises.forEach((_, i) => { delete next[keyFor(i)]; });
    return next;
  });

  // day totals
  let totalSets = 0, doneSets = 0;
  D.exercises.forEach((ex, i) => {
    const t = setCount(ex.sets);
    totalSets += t;
    doneSets += Math.min(progress[keyFor(i)] || 0, t);
  });
  const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
  const dayComplete = totalSets > 0 && doneSets >= totalSets;

  return (
    <div className="app">
      {/* HERO */}
      <header className="hero" style={{ "--c": c }}>
        <div className="hero-glow" style={{ background: `radial-gradient(ellipse at 50% 0%, ${c}22 0%, transparent 60%)` }} />
        <div className="kicker" style={{ color: c }}>HOME GYM · 3-MONTH PROGRAM</div>
        <h1>150 → 160 lbs</h1>
        <p className="hero-sub">2× 35LB DUMBBELLS · INCLINE BENCH · AB MACHINE</p>
        <div className="hero-stats">
          {[["4", "days/week"], ["+10 lbs", "lean mass goal"], ["12", "weeks total"], ["35 lb", "dumbbell limit"]].map(([v, l]) => (
            <div key={l} className="hstat">
              <div className="hstat-v" style={{ color: c }}>{v}</div>
              <div className="hstat-l">{l.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </header>

      {/* PHASE TABS */}
      <nav className="phase-nav">
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => { setPhase(i); setDay("Monday"); setTab("workout"); }}
            className={"phase-btn" + (phase === i ? " active" : "")}
            style={phase === i ? { "--c": p.color, borderBottomColor: p.color, color: p.color } : {}}
          >
            <span className="phase-btn-label">{p.label}</span>
            <span className="phase-btn-weeks">{p.weeks}</span>
          </button>
        ))}
      </nav>

      <main className="body">
        {/* PHASE BANNER */}
        <section className="banner" style={{ borderColor: c + "55" }}>
          <div>
            <div className="banner-title">{P.title}</div>
            <div className="banner-goal">{P.goal}</div>
          </div>
          <div className="banner-weeks" style={{ color: c, background: c + "1f", borderColor: c + "55" }}>{P.weeks}</div>
        </section>

        {/* MACROS */}
        <section className="macros">
          {[["KCAL", P.calories], ["PROTEIN", P.protein], ["CARBS", P.carbs], ["FATS", P.fats]].map(([l, v]) => (
            <div key={l} className="macro">
              <div className="macro-v" style={{ color: c }}>{v}</div>
              <div className="macro-l">{l}</div>
            </div>
          ))}
        </section>

        {/* DAY SELECTOR */}
        <section className="days">
          {DAY_ORDER.map((d) => (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={"day-btn" + (day === d ? " active" : "")}
              style={day === d ? { color: c, borderColor: c, background: c + "26" } : {}}
            >
              {d.toUpperCase().slice(0, 3)}
            </button>
          ))}
          {REST_DAYS.map((d) => (
            <button key={d} className="day-btn rest" disabled>{d.toUpperCase().slice(0, 3)}</button>
          ))}
        </section>

        {/* DAY HEADER */}
        <div className="day-head">
          <span className="tag" style={{ color: c, background: c + "26", borderColor: c + "66" }}>{D.tag}</span>
          <span className="day-focus">{D.focus}</span>
        </div>

        {/* TABS */}
        <div className="tabs">
          {["workout", "meals"].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={"tab" + (tab === t ? " active" : "")}>
              {t === "workout" ? "💪 Workout" : "🍽 Meals"}
            </button>
          ))}
        </div>

        {/* WORKOUT */}
        {tab === "workout" && (
          <div>
            {/* progress bar */}
            <div className="progress-card" style={{ borderColor: dayComplete ? c : "#2a2d3e" }}>
              <div className="progress-top">
                <span className="progress-label">
                  {dayComplete ? "DAY COMPLETE 🔥" : "SETS COMPLETED"}
                </span>
                <div className="progress-right">
                  <span className="progress-count" style={{ color: c }}>{doneSets}<span className="progress-total">/{totalSets}</span></span>
                  <button className="reset-btn" onClick={resetDay}>RESET</button>
                </div>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: pct + "%", background: c }} />
              </div>
            </div>

            <div className="ex-list">
              {D.exercises.map((ex, i) => {
                const total = setCount(ex.sets);
                const done = Math.min(progress[keyFor(i)] || 0, total);
                const complete = total > 0 && done >= total;
                return (
                  <div key={i} className={"ex" + (complete ? " ex-done" : "")} style={complete ? { borderColor: c + "66" } : {}}>
                    <div className="ex-top">
                      <span className="ex-num" style={complete ? { color: c } : {}}>{String(i + 1).padStart(2, "0")}</span>
                      <div className="ex-main">
                        <div className="ex-name">{ex.name}</div>
                        <div className="ex-tip">{ex.tip}</div>
                      </div>
                      <div className="ex-prescription">
                        <div className="ex-sr" style={{ color: c }}>{ex.sets}×{ex.reps}</div>
                        <div className="ex-rest">{ex.rest} rest</div>
                      </div>
                    </div>
                    <div className="ex-track">
                      <span className="ex-track-count">{done}/{total} sets</span>
                      <SetDots total={total} done={done} color={c} onSet={(n) => setDone(i, n)} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="note overload">
              <strong>PROGRESSIVE OVERLOAD</strong> — Add reps before weight. When you hit the top of the rep range, add 2.5–5 lbs next week.
            </div>
          </div>
        )}

        {/* MEALS */}
        {tab === "meals" && (
          <div className="meals">
            {MEAL_ORDER.map((mk) => {
              const meal = P.meals[mk];
              return (
                <div key={mk} className="meal">
                  <div className="meal-label">{MEAL_LABELS[mk].toUpperCase()}</div>
                  <div className="meal-row">
                    <div className="meal-main">
                      <div className="meal-name">{meal.name}</div>
                      <div className="meal-items">{meal.items}</div>
                    </div>
                    <div className="meal-macros" style={{ background: c + "1a", borderColor: c + "44" }}>
                      <div className="meal-kcal" style={{ color: c }}>{meal.kcal}</div>
                      <div className="meal-kcal-l" style={{ color: c }}>KCAL</div>
                      <div className="meal-pcf" style={{ borderColor: c + "33" }}>
                        {[["P", meal.p], ["C", meal.c], ["F", meal.f]].map(([l, v]) => (
                          <div key={l}>
                            <div className="pcf-v">{v}</div>
                            <div className="pcf-l">{l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="note" style={{ borderColor: c + "44" }}>💡 {P.note}</div>
          </div>
        )}

        {/* REST DAYS */}
        <div className="rest-note">
          <span className="rest-emoji">🛌</span>
          <div>
            <div className="rest-title">REST DAYS — WED · FRI · SUN</div>
            <div className="rest-body">Light walk 20–30 min. Stretch hips &amp; shoulders. Foam roll if available. Hit your protein target even on rest days — muscle is built during recovery.</div>
          </div>
        </div>

        {/* ROADMAP */}
        <section className="block">
          <div className="block-head">12-WEEK ROADMAP</div>
          <div className="roadmap">
            {[
              ["Weeks 1–4", "#4FC3F7", "Build form, establish routine, aim for +2–3 lbs"],
              ["Weeks 5–8", "#FFB347", "Increase weights, add volume, aim for +4–5 lbs total"],
              ["Weeks 9–12", "#A8E063", "Max strength, tighten diet, abs emerge, reach 160 lbs"],
            ].map(([w, col, desc]) => (
              <div key={w} className="road-row">
                <div className="road-bar" style={{ background: col }} />
                <div>
                  <div className="road-w" style={{ color: col }}>{w}</div>
                  <div className="road-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SUPPLEMENTS */}
        <section className="block">
          <div className="block-head">SUPPLEMENT BASICS</div>
          <div className="supps">
            {[
              ["Whey Protein", "25–30g post-workout to hit protein targets"],
              ["Creatine Monohydrate", "5g daily — most proven muscle builder"],
              ["Multivitamin", "General health insurance"],
              ["Water", "3–4 liters/day — performance &amp; recovery"],
            ].map(([name, desc]) => (
              <div key={name} className="supp">
                <span className="supp-dot" style={{ background: c }} />
                <span><strong>{name}</strong> — <span dangerouslySetInnerHTML={{ __html: desc }} /></span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
