"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const router = useRouter();

  function startTournament(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({ name, sport: "Volleyball" });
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
            <p className="eyebrow">NOW AVAILABLE</p>
            <h2>Volleyball tournament management</h2>
            <div className="grid volleyball-grid">
              <button className="sport" onClick={() => setShowCreate(true)}>
                <span className="emoji">🏐</span><strong>Volleyball</strong><small>Indoor · Beach · Tournament setup</small>
              </button>
            </div>
            <p className="coming-soon">Basketball, Cricket and other sports will be added in upcoming releases.</p>
          </section>
        </>
      ) : (
        <section className="create">
          <p className="eyebrow">NEW COMPETITION · STEP 1 OF 2</p>
          <h1>Create tournament</h1>
          <p className="intro">Start by entering your tournament name. You’ll configure the volleyball rules in the next step.</p>
          <form onSubmit={startTournament}>
            <label>Tournament name<input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Lawyers Premier League"/></label>
            <label>Sport<div className="locked-sport"><span>🏐</span><strong>Volleyball</strong><small>Currently available</small></div></label>
            <div className="form-actions">
              <button type="button" className="button secondary" onClick={() => setShowCreate(false)}>Back</button>
              <button className="button" type="submit">Next: Tournament rules →</button>
            </div>
          </form>
        </section>
      )}
      <footer>© {new Date().getFullYear()} HATTRICK SOLUTION · SPORTS TECHNOLOGY & BROADCAST</footer>
    </main>
  );
}
