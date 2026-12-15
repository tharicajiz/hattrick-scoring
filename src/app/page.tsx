"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const sports = [
  ["🏐", "Volleyball", "Indoor · Beach · 6v6"],
  ["🏀", "Basketball", "5v5 · 3x3"],
  ["🏏", "Cricket", "T20 · One Day · Tennis Ball"],
  ["⚽", "Football", "11-a-side · Futsal"],
  ["🏸", "Badminton", "Singles · Doubles"],
  ["🎾", "Tennis", "Singles · Doubles"],
  ["🤼", "Kabaddi", "Standard · Circle style"],
  ["🏑", "Hockey", "Field hockey"],
] as const;

export default function Home() {
  const [showCreate, setShowCreate] = useState(false);
  const [sport, setSport] = useState("Volleyball");
  const [name, setName] = useState("");
  const router = useRouter();

  function startTournament(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sport !== "Volleyball") {
      alert(`${sport} tournament setup is coming soon. Volleyball is currently available.`);
      return;
    }
    const params = new URLSearchParams({ name, sport });
    router.push(`/tournaments/volleyball/rules?${params.toString()}`);
  }

  return (
    <main className="page">
      <header className="header">
        <a className="brand" href="/">✦ HATTRICK <span>SCORING</span></a>
        <button className="button secondary" onClick={() => setShowCreate(true)}>Create Tournament →</button>
      </header>
      {!showCreate ? (
        <>
          <section className="hero">
            <p className="eyebrow">SPORTS TOURNAMENT OPERATING SYSTEM</p>
            <h1>Every game.<br/><span>Every moment.</span><br/>Under control.</h1>
            <p className="intro">Manage tournaments, run live scoring and bring every result together in one professional platform.</p>
            <button className="button" onClick={() => setShowCreate(true)}>Create Tournament →</button>
          </section>
          <section className="sports">
            <p className="eyebrow">MULTI-SPORT PLATFORM</p>
            <h2>One platform. Every sport.</h2>
            <div className="grid">
              {sports.map(([icon, title, desc]) => (
                <button className="sport" key={title} onClick={() => { setSport(title); setShowCreate(true); }}>
                  <span className="emoji">{icon}</span><strong>{title}</strong><small>{desc}</small>
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="create">
          <p className="eyebrow">NEW COMPETITION · STEP 1 OF 2</p>
          <h1>Create tournament</h1>
          <p className="intro">Enter your tournament details. Volleyball setup is available now; other sports will be enabled in later releases.</p>
          <form onSubmit={startTournament}>
            <label>Tournament name<input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Lawyers Premier League"/></label>
            <label>Sport<select value={sport} onChange={e => setSport(e.target.value)}>{sports.map(([icon, title]) => <option key={title} value={title}>{title}</option>)}</select></label>
            <div className="form-actions">
              <button type="button" className="button secondary" onClick={() => setShowCreate(false)}>Back</button>
              <button className="button" type="submit">{sport === "Volleyball" ? "Next: Tournament rules →" : "Continue →"}</button>
            </div>
          </form>
        </section>
      )}
      <footer>© {new Date().getFullYear()} HATTRICK SOLUTION · SPORTS TECHNOLOGY & BROADCAST</footer>
    </main>
  );
}
