import roster from "./obscuraRoster.json";
import publishedCertificateIds from "./obscuraCertificates.json";

export interface ObscuraMember {
  id: string;
  name: string | null;
}
export interface ObscuraTeam {
  id: string;
  name: string;
  privateRank: number;
  score: string;
  awardPlace: number | null;
  writeupAppreciation: boolean;
  members: ObscuraMember[];
}
// Public names only. Contact details, source reports and local output paths stay out of this repository.
// Snapshot: 6 December 2026 standings, with participant name replies and organizer approval through 10 December.
export const obscuraTeams: ObscuraTeam[] = roster;
export const obscura = {
  name: "OBSCURA",
  description:
    "Satellite AI research on predicting atmospheric signals at unseen industrial sites.",
  kaggleUrl: "https://www.kaggle.com/competitions/obscura",
  leaderboardUrl: "https://www.kaggle.com/competitions/obscura/leaderboard",
  devpostUrl: "https://obscura.devpost.com/",
};
export const obscuraWinnersBanner = {
  preview: "/images/obscura/winners-640.webp",
  image: "/images/obscura/winners-1800.webp",
  full: "/images/obscura/winners-full.jpg",
};
export const obscuraParticipantCount = obscuraTeams.reduce(
  (n, t) => n + t.members.length,
  0,
);
export const obscuraCertificateCount = obscuraTeams.reduce(
  (n, t) => n + t.members.filter((m) => m.name !== null).length,
  0,
);
export const obscuraAwards = obscuraTeams
  .filter((t) => t.awardPlace !== null)
  .sort((a, b) => a.awardPlace! - b.awardPlace!);
export const certificatePath = (member: ObscuraMember) =>
  `/competitions/obscura/certificates/${member.id}`;
export function awardLabel(team: ObscuraTeam): string {
  if (team.awardPlace)
    return `${["1st", "2nd", "3rd"][team.awardPlace - 1]} place`;
  return team.writeupAppreciation
    ? "Research Write-up Appreciation"
    : "Participation";
}
export function filterObscuraTeams(query: string): ObscuraTeam[] {
  const term = query.trim().toLocaleLowerCase();
  return obscuraTeams.filter((t) =>
    [t.name, String(t.privateRank), ...t.members.map((m) => m.name ?? "")].some(
      (s) => s.toLocaleLowerCase().includes(term),
    ),
  );
}
export function findObscuraParticipant(id: string | undefined) {
  const team = obscuraTeams.find((t) => t.members.some((m) => m.id === id));
  const member = team?.members.find((m) => m.id === id);
  return team && member ? { team, member } : null;
}
// Organizer authorized publication on 10 December 2026.
// The unnamed recipient is omitted from this certificate release.
export const obscuraCertificatesReleased = true;
const publishedCertificates = new Set(publishedCertificateIds);
export function certificateAssets(
  member: ObscuraMember,
): { pdf: string; preview: string } | null {
  if (!obscuraCertificatesReleased || !member.name) return null;
  if (!publishedCertificates.has(member.id)) return null;
  return {
    pdf: `/certificates/obscura/${member.id}.pdf`,
    preview: `/certificates/obscura/${member.id}.jpg`,
  };
}
