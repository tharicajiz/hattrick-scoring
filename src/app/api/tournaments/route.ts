import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Tournament name is required." }, { status: 400 });
  const slug = `${slugify(name)}-${Date.now().toString(36)}`;

  const tournament = await prisma.tournament.create({
    data: {
      name,
      slug,
      sport: "VOLLEYBALL",
      competitionType: body.competitionType === "Beach Volleyball" ? "BEACH" : "INDOOR",
      format: String(body.format || "Group Stage + Knockout").toUpperCase().replace(/[^A-Z0-9]+/g, "_"),
      matchFormat: String(body.matchFormat || "Best of 5 sets").toUpperCase().replace(/[^A-Z0-9]+/g, "_"),
      regularPoints: Number(body.regularPoints || 25),
      decidingPoints: Number(body.decidingPoints || 15),
      winByTwo: Boolean(body.winByTwo),
      teamCount: Number(body.teamCount || 8),
      playersPerTeam: Number(body.playersPerTeam || 12),
      liberoEnabled: Boolean(body.libero),
    },
  });
  return NextResponse.json({ tournament }, { status: 201 });
}
