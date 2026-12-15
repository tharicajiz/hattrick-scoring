"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function VolleyballRulesContent() {
  const params = useSearchParams();
  const router = useRouter();
  const tournamentName = params.get("name") || "New Volleyball Tournament";
  const [competitionType, setCompetitionType] = useState("Indoor Volleyball");
  const [format, setFormat] = useState("Group Stage + Knockout");
  const [matchFormat, setMatchFormat] = useState("Best of 5 sets");
  const [regularPoints, setRegularPoints] = useState("25");
  const [decidingPoints, setDecidingPoints] = useState("15");
  const [winByTwo, setWinByTwo] = useState(true);
  const [teamCount, setTeamCount] = useState("8");
  const [playersPerTeam, setPlayersPerTeam] = useState("12");
  const [libero, setLibero] = useState(true);
  const [message, setMessage] = useState("");

  async function saveRules(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch("/api/tournaments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: tournamentName, competitionType, format, matchFormat, regularPoints, decidingPoints, winByTwo, teamCount, playersPerTeam, libero }),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "Could not create tournament. Check your database connection.");
      return;
    }
    router.push(`/tournaments/volleyball/teams?slug=${encodeURIComponent(result.tournament.slug)}&name=${encodeURIComponent(tournamentName)}&teamCount=${teamCount}&playersPerTeam=${playersPerTeam}`);
  }

  return (
    <main className="page">
      <header className="header">
        <a className="brand" href="/">✦ HATTRICK <span>SCORING</span></a>
        <span className="step-label">TOURNAMENT SETUP · 02 / 02</span>
      </header>
      <section className="rules-page">
        <a className="back-link" href="/">← Back to dashboard</a>
        <p className="eyebrow">VOLLEYBALL · TOURNAMENT CONFIGURATION</p>
        <h1>Tournament rules</h1>
        <p className="intro">Set the competition structure and playing rules for <strong>{tournamentName}</strong>.</p>

        <form onSubmit={saveRules}>
          <section className="rule-card">
            <div className="rule-heading"><span className="rule-number">01</span><div><h2>Competition setup</h2><p>Choose how your volleyball tournament will be conducted.</p></div></div>
            <div className="rule-fields">
              <label>Competition type<select value={competitionType} onChange={e=>setCompetitionType(e.target.value)}><option>Indoor Volleyball</option><option>Beach Volleyball</option></select></label>
              <label>Tournament format<select value={format} onChange={e=>setFormat(e.target.value)}><option>Group Stage + Knockout</option><option>League (Round Robin)</option><option>Single Elimination</option><option>Double Elimination</option></select></label>
              <label>Number of teams<input type="number" min="2" max="128" value={teamCount} onChange={e=>setTeamCount(e.target.value)} required/></label>
            </div>
          </section>

          <section className="rule-card">
            <div className="rule-heading"><span className="rule-number">02</span><div><h2>Match rules</h2><p>Configure sets and points. Defaults follow the common indoor volleyball match format and can be customized.</p></div></div>
            <div className="rule-fields">
              <label>Match format<select value={matchFormat} onChange={e=>setMatchFormat(e.target.value)}><option>Best of 5 sets</option><option>Best of 3 sets</option><option>Single set</option></select></label>
              <label>Points per regular set<input type="number" min="1" max="99" value={regularPoints} onChange={e=>setRegularPoints(e.target.value)} required/></label>
              <label>Points in deciding set<input type="number" min="1" max="99" value={decidingPoints} onChange={e=>setDecidingPoints(e.target.value)} required/></label>
            </div>
            <label className="check-row"><input type="checkbox" checked={winByTwo} onChange={e=>setWinByTwo(e.target.checked)}/><span><strong>Win by 2 points</strong><small>A set must be won with at least a two-point lead.</small></span></label>
          </section>

          <section className="rule-card">
            <div className="rule-heading"><span className="rule-number">03</span><div><h2>Team & player rules</h2><p>Set the squad size and libero option for team registration.</p></div></div>
            <div className="rule-fields">
              <label>Maximum players per team<input type="number" min="2" max="30" value={playersPerTeam} onChange={e=>setPlayersPerTeam(e.target.value)} required/></label>
            </div>
            <label className="check-row"><input type="checkbox" checked={libero} onChange={e=>setLibero(e.target.checked)}/><span><strong>Enable libero player</strong><small>Allow teams to designate libero player(s) in their squad.</small></span></label>
          </section>

          <div className="rules-actions"><a className="button secondary" href="/">Cancel</a><button className="button" type="submit">Save rules & continue →</button></div>
          {message && <p className="success-message">{message}</p>}
        </form>
        <p className="rules-disclaimer">These are tournament configuration defaults. Organizers can customize them to match the competition regulations.</p>
      </section>
      <footer>© {new Date().getFullYear()} HATTRICK SOLUTION · SPORTS TECHNOLOGY & BROADCAST</footer>
    </main>
  );
}

export default function VolleyballRulesPage() {
  return <Suspense fallback={<main className="page"><p className="intro">Loading tournament rules…</p></main>}><VolleyballRulesContent /></Suspense>;
}
