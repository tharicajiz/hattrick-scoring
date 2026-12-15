import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { slug } = await params;
  const tournament = await prisma.tournament.findUnique({
    where: { slug },
    include: { teams: { orderBy: { seed: "asc" } } },
  });
  if (!tournament) return NextResponse.json({ error: "Tournament not found" }, { status: 404 });
  return NextResponse.json({ tournament, teams: tournament.teams });
}

export async function POST(request: NextRequest, { params }: Context) {
  const { slug } = await params;
  const body = await request.json();
  if (!Array.isArray(body.teams) || body.teams.length === 0) {
    return NextResponse.json({ error: "At least one team is required." }, { status: 400 });
  }

  const tournament = await prisma.tournament.findUnique({ where: { slug } });
  if (!tournament) return NextResponse.json({ error: "Tournament not found" }, { status: 404 });
  if (body.teams.length !== tournament.teamCount) {
    return NextResponse.json({ error: `Exactly ${tournament.teamCount} teams are required.` }, { status: 400 });
  }

  const normalized = body.teams.map((team: { name?: string; shortName?: string; manager?: string; phone?: string; city?: string }, index: number) => ({
    name: String(team.name || "").trim(),
    shortName: String(team.shortName || "").trim().toUpperCase(),
    manager: String(team.manager || "").trim() || null,
    phone: String(team.phone || "").trim() || null,
    city: String(team.city || "").trim() || null,
    seed: index + 1,
  }));

  if (normalized.some(team => !team.name || !team.shortName)) {
    return NextResponse.json({ error: "Every team needs a name and short code." }, { status: 400 });
  }
  if (new Set(normalized.map(team => team.shortName)).size !== normalized.length) {
    return NextResponse.json({ error: "Team short codes must be unique." }, { status: 400 });
  }

  const saved = await prisma.$transaction(async tx => {
    await tx.team.deleteMany({ where: { tournamentId: tournament.id } });
    await tx.team.createMany({ data: normalized.map(team => ({ ...team, tournamentId: tournament.id })) });
    return tx.team.findMany({ where: { tournamentId: tournament.id }, orderBy: { seed: "asc" } });
  });

  return NextResponse.json({ teams: saved }, { status: 201 });
}
