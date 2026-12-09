import roster from "./obscuraRoster.json";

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
// Snapshot: 6 December 2026 standings, with participant name replies through 9 December.
export const obscuraTeams: ObscuraTeam[] = roster;
export const obscura = {
  name: "OBSCURA",
  description:
    "Satellite AI research on predicting atmospheric signals at unseen industrial sites.",
  kaggleUrl: "https://www.kaggle.com/competitions/obscura",
  leaderboardUrl: "https://www.kaggle.com/competitions/obscura/leaderboard",
  devpostUrl: "https://obscura.devpost.com/",
};
export const obscuraParticipantCount = obscuraTeams.reduce(
  (n, t) => n + t.members.length,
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
// Release is intentionally closed. A UI flag does not protect files in public/:
// do not copy any PDFs or previews there until the organizer authorizes publication.
export const obscuraCertificatesReleased = false;
const files = import.meta.glob("/public/certificates/obscura/*.{pdf,jpg}", {
  eager: true,
  query: "?url",
  import: "default",
});
export function certificateAssets(
  member: ObscuraMember,
): { pdf: string; preview: string } | null {
  if (!obscuraCertificatesReleased || !member.name) return null;
  const base = `/public/certificates/obscura/${member.id}`;
  if (
    !Object.prototype.hasOwnProperty.call(files, `${base}.pdf`) ||
    !Object.prototype.hasOwnProperty.call(files, `${base}.jpg`)
  )
    return null;
  return {
    pdf: `/certificates/obscura/${member.id}.pdf`,
    preview: `/certificates/obscura/${member.id}.jpg`,
  };
}
