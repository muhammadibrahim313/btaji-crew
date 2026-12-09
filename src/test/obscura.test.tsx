import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { existsSync } from "node:fs";
import {
  obscuraTeams,
  obscuraAwards,
  obscuraParticipantCount,
  awardLabel,
  certificatePath,
  certificateAssets,
  filterObscuraTeams,
  obscuraCertificatesReleased,
} from "@/data/obscura";
import ObscuraCertificate from "@/pages/ObscuraCertificate";

describe("OBSCURA awards and closed certificate publication", () => {
  it("keeps judged placement independent of private rank and personal URLs separate", () => {
    expect(obscuraAwards.map((t) => t.privateRank)).toEqual([1, 2, 5]);
    const third = obscuraAwards[2];
    expect(third.members.map((m) => m.name)).toEqual([
      "Maria Nadeem",
      "Mehak Iftikhar",
      "Anila Bukhari",
      "Maria Aqdas",
    ]);
    expect(new Set(third.members.map(certificatePath)).size).toBe(4);
    expect(awardLabel(obscuraTeams.find((t) => t.privateRank === 3)!)).toBe(
      "Participation",
    );
    expect(awardLabel(obscuraTeams.find((t) => t.privateRank === 19)!)).toBe(
      "Research Write-up Appreciation",
    );
    expect(obscuraTeams).toHaveLength(48);
    expect(obscuraParticipantCount).toBe(64);
    expect(
      new Set(obscuraTeams.flatMap((t) => t.members.map((m) => m.id))).size,
    ).toBe(64);
  });
  it("finds teammates without replacing team membership or rank", () => {
    const result = filterObscuraTeams("  mehak IFTIKHAR  ");
    expect(result).toHaveLength(1);
    expect(result[0].privateRank).toBe(5);
    expect(result[0].members).toHaveLength(4);
    expect(filterObscuraTeams("not-a-person")).toEqual([]);
  });
  it("does not expose certificate files while publication is closed", () => {
    expect(obscuraCertificatesReleased).toBe(false);
    expect(
      obscuraTeams
        .flatMap((t) => t.members)
        .every((m) => certificateAssets(m) === null),
    ).toBe(true);
    expect(existsSync("public/certificates/obscura")).toBe(false);
    render(
      <MemoryRouter
        initialEntries={["/competitions/obscura/certificates/1327373-1"]}
      >
        <Routes>
          <Route
            path="/competitions/obscura/certificates/:participantId"
            element={<ObscuraCertificate />}
          />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "Maria Nadeem" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Certificate coming soon" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /download|open certificate/i }),
    ).not.toBeInTheDocument();
    expect(
      document.querySelector('img[src*="certificates/obscura"]'),
    ).toBeNull();
  });
});
