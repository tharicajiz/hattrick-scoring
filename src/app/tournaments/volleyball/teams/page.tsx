"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type Team = { id: number; name: string; shortName: string; manager: string; phone: string; city: string };

function VolleyballTeamsContent() {
  const params = useSearchParams();
  const tournamentName = params.get("name") || "Volleyball Tournament";
  const tournamentSlug = params.get("slug") || "";
  const requestedCount = Math.min(128, Math.max(2, Number(params.get("teamCount") || 8)));
  const playersPerTeam = params.get("playersPerTeam") || "12";
  const [teams, setTeams] = useState<Team[]>([{ id: 1, name: "", shortName: "", manager: "", phone: "", city: "" }]);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tournamentSlug) return;
    fetch(`/api/tournaments/${encodeURIComponent(tournamentSlug)}/teams`)
      .then(async response => { if (!response.ok) throw new Error("Could not load saved teams."); return response.json(); })
      .then(data => { if (data.teams?.length) setTeams(data.teams.map((team: Team) => ({ id: team.id as unknown as number, name: team.name, shortName: team.shortName, manager: team.manager || "", phone: team.phone || "", city: team.city || "" }))); })
      .catch(() => setError("Could not load saved teams. Check that the database is connected."));
  }, [tournamentSlug]);
  const remaining = requestedCount - teams.length;
  const completeTeams = useMemo(() => teams.filter(t => t.name.trim() && t.shortName.trim()).length, [teams]);

  function updateTeam(id: number, field: keyof Omit<Team, "id">, value: string) {
    setTeams(current => current.map(team => team.id === id ? { ...team, [field]: value } : team));
    setSaved(false);
  }

  function addTeam() {
    if (teams.length >= requestedCount) return;
    setTeams(current => [...current, { id: Math.max(0, ...current.map(t => t.id)) + 1, name: "", shortName: "", manager: "", phone: "", city: "" }]);
  }

  function removeTeam(id: number) {
    setTeams(current => current.length > 1 ? current.filter(t => t.id !== id) : current);
    setSaved(false);
  }

  async function saveTeams(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (teams.length !== requestedCount || completeTeams !== requestedCount) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/tournaments/${encodeURIComponent(tournamentSlug)}/teams`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teams }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save teams.");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save teams.");
    } finally { setLoading(false); }
  }

  return (
    <main className="page">
      <header className="header">
        <a className="brand" href="/">✦ HATTRICK <span>SCORING</span></a>
        <span className="step-label">TOURNAMENT SETUP · 03 / 03</span>
      </header>
      <section className="rules-page teams-page">
        <a className="back-link" href={`/tournaments/volleyball/rules?${params.toString()}`}>← Back to tournament rules</a>
        <p className="eyebrow">VOLLEYBALL · TEAM REGISTRATION</p>
        <h1>Create teams</h1>
        <p className="intro">Register the participating teams for <strong>{tournamentName}</strong>. Add team details below.</p>

        <div className="team-summary">
          <div><strong>{teams.length} / {requestedCount}</strong><span>Teams added</span></div>
          <div><strong>{completeTeams} / {requestedCount}</strong><span>Teams completed</span></div>
          <div><strong>{playersPerTeam}</strong><span>Max players / team</span></div>
        </div>

        <form onSubmit={saveTeams}>
          {teams.map((team, index) => (
            <section className="rule-card team-card" key={team.id}>
              <div className="team-card-heading">
                <div className="rule-heading"><span className="rule-number">{String(index + 1).padStart(2, "0")}</span><div><h2>Team {index + 1}</h2><p>Enter the official team details.</p></div></div>
                {teams.length > 1 && <button type="button" className="remove-team" onClick={() => removeTeam(team.id)}>Remove</button>}
              </div>
              <div className="rule-fields">
                <label>Team name *<input required value={team.name} onChange={e=>updateTeam(team.id,"name",e.target.value)} placeholder="e.g. Hattrick Warriors"/></label>
                <label>Short name / code *<input required maxLength={8} value={team.shortName} onChange={e=>updateTeam(team.id,"shortName",e.target.value.toUpperCase())} placeholder="e.g. HTW"/></label>
                <label>Team manager<input value={team.manager} onChange={e=>updateTeam(team.id,"manager",e.target.value)} placeholder="Manager name"/></label>
                <label>Contact number<input type="tel" value={team.phone} onChange={e=>updateTeam(team.id,"phone",e.target.value)} placeholder="Mobile number"/></label>
                <label>City / District<input value={team.city} onChange={e=>updateTeam(team.id,"city",e.target.value)} placeholder="Team location"/></label>
              </div>
            </section>
          ))}

          {remaining > 0 && <button type="button" className="add-team-button" onClick={addTeam}>＋ Add another team <span>{remaining} remaining</span></button>}
          {teams.length < requestedCount && <p className="team-hint">Add all {requestedCount} teams to continue. You can remove a team if you added one by mistake.</p>}
          <div className="rules-actions">
            <a className="button secondary" href={`/tournaments/volleyball/rules?${params.toString()}`}>Back</a>
            <button className="button" type="submit" disabled={loading || teams.length !== requestedCount || completeTeams !== requestedCount}>{loading ? "Saving…" : "Save teams →"}</button>
          </div>
          {saved && <p className="success-message">All {requestedCount} teams saved successfully to the database for {tournamentName}.</p>}
          {error && <p className="error-message">{error}</p>}
        </form>
        <p className="rules-disclaimer">Team registration is manual. Player squad registration (up to {playersPerTeam} players per team) will be configured after team setup.</p>
      </section>
      <footer>© {new Date().getFullYear()} HATTRICK SOLUTION · SPORTS TECHNOLOGY & BROADCAST</footer>
    </main>
  );
}

export default function VolleyballTeamsPage() {
  return <Suspense fallback={<main className="page"><p className="intro">Loading team registration…</p></main>}><VolleyballTeamsContent /></Suspense>;
}
