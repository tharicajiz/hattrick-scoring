import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const dummyTeams = [
  { name: "Mannai Warriors", shortName: "MNW", manager: "Arun Kumar", city: "Mannargudi" },
  { name: "Delta Spikers", shortName: "DLS", manager: "Karthik Raj", city: "Thiruvarur" },
  { name: "Royal Challengers", shortName: "RCH", manager: "Vijay Anand", city: "Thanjavur" },
  { name: "Thanjai Titans", shortName: "TJT", manager: "Praveen", city: "Thanjavur" },
  { name: "Coastal Kings", shortName: "CLK", manager: "Sathish", city: "Nagapattinam" },
  { name: "Muthu Warriors", shortName: "MTW", manager: "Mohamed Faisal", city: "Mannargudi" },
  { name: "Rising Stars", shortName: "RGS", manager: "Naveen", city: "Kumbakonam" },
  { name: "United Smashers", shortName: "UNS", manager: "Bharath", city: "Pattukkottai" },
];

async function main() {
  const tournament = await prisma.tournament.upsert({
    where: { slug: "lawyers-premier-league-volleyball" },
    update: { name: "Lawyers Premier League", teamCount: 8, sport: "VOLLEYBALL" },
    create: {
      name: "Lawyers Premier League",
      slug: "lawyers-premier-league-volleyball",
      sport: "VOLLEYBALL",
      competitionType: "INDOOR",
      format: "GROUP_KNOCKOUT",
      matchFormat: "BEST_OF_3",
      regularPoints: 25,
      decidingPoints: 15,
      winByTwo: true,
      teamCount: 8,
      playersPerTeam: 12,
      liberoEnabled: true,
    },
  });

  for (const [index, team] of dummyTeams.entries()) {
    await prisma.team.upsert({
      where: { tournamentId_shortName: { tournamentId: tournament.id, shortName: team.shortName } },
      update: { ...team, seed: index + 1 },
      create: { ...team, seed: index + 1, tournamentId: tournament.id },
    });
  }

  console.log(`Seeded tournament "${tournament.name}" with ${dummyTeams.length} dummy teams.`);
}

main()
  .catch((error) => { console.error(error); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
