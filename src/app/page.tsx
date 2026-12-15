"use client";

import { useState } from "react";

const sports = [
  ["🏐", "Volleyball", "Indoor · Beach · 6v6"],
  ["🏀", "Basketball", "5v5 · 3x3"],
  ["🏏", "Cricket", "T20 · One Day · Tennis Ball"],
  ["⚽", "Football", "11-a-side · Futsal"],
  ["🏸", "Badminton", "Singles · Doubles"],
  ["🎾", "Tennis", "Singles · Doubles"],
  ["🤼", "Kabaddi", "Standard · Circle style"],
  ["🏑", "Hockey", "Field hockey"],
];

export default function Home() {
  const [showCreate, setShowCreate] = useState(false);
  const [sport, setSport] = useState("Volleyball");
  const [name, setName] = useState("");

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
          <p className="eyebrow">NEW COMPETITION</p>
          <h1>Create tournament</h1>
          <p className="intro">Enter tournament details to create your competition.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert(`Tournament "${name}" created for ${sport}. Tournament management screens are the next development step.`); }}>
            <label>Tournament name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter tournament name"/></label>
            <label>Sport<select value={sport} onChange={e => setSport(e.target.value)}>{sports.map(([, title]) => <option key={title}>{title}</option>)}</select></label>
            <label>Format<select><option>Group + Knockout</option><option>League</option><option>Knockout</option><option>Round Robin</option></select></label>
            <div className="form-actions"><button type="button" className="button secondary" onClick={() => setShowCreate(false)}>Back</button><button className="button" type="submit">Create tournament →</button></div>
          </form>
        </section>
      )}
      <footer>© {new Date().getFullYear()} HATTRICK SOLUTION · SPORTS TECHNOLOGY & BROADCAST</footer>
    </main>
  );
}
