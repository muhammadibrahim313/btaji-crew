import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import publishedCertificateFiles from "@/data/certificateFiles.json";
import {
  obscuraTeams,
  obscuraAwards,
  obscuraCertificateCount,
  obscuraParticipantCount,
  awardLabel,
  certificatePath,
  certificateAssets,
  filterObscuraTeams,
  obscuraCertificatesReleased,
} from "@/data/obscura";
import ObscuraCertificate from "@/pages/ObscuraCertificate";

describe("OBSCURA awards and published certificates", () => {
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
    expect(obscuraTeams).toHaveLength(49);
    expect(obscuraParticipantCount).toBe(65);
    expect(
      new Set(obscuraTeams.flatMap((t) => t.members.map((m) => m.id))).size,
    ).toBe(65);
  });
  it("finds teammates without replacing team membership or rank", () => {
    const result = filterObscuraTeams("  mehak IFTIKHAR  ");
    expect(result).toHaveLength(1);
    expect(result[0].privateRank).toBe(5);
    expect(result[0].members).toHaveLength(4);
    expect(filterObscuraTeams("not-a-person")).toEqual([]);
  });
  it("publishes complete PDF and preview pairs while excluding the unnamed recipient", () => {
    expect(obscuraCertificatesReleased).toBe(true);
    expect(obscuraCertificateCount).toBe(64);
    for (const member of obscuraTeams.flatMap((t) => t.members)) {
      const assets = certificateAssets(member);
      if (!member.name) {
        expect(member.id).toBe("1315471-1");
        expect(assets).toBeNull();
        expect(publishedCertificateFiles).not.toContain(`certificates/obscura/${member.id}.pdf`);
      } else {
        expect(assets).not.toBeNull();
        expect(publishedCertificateFiles).toContain(assets!.pdf.slice(1));
        expect(publishedCertificateFiles).toContain(assets!.preview.slice(1));
      }
    }
    render(
      <MemoryRouter initialEntries={["/competitions/obscura/certificates/1327373-1"]}>
        <Routes><Route path="/competitions/obscura/certificates/:participantId" element={<ObscuraCertificate />} /></Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Maria Nadeem" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Download PDF/i })).toHaveAttribute("href", "/certificates/obscura/1327373-1.pdf");
    expect(screen.getByRole("link", { name: /Open certificate/i })).toHaveAttribute("target", "_blank");
    expect(screen.getByAltText("OBSCURA 3rd place certificate for Maria Nadeem")).toHaveAttribute("src", "/certificates/obscura/1327373-1.jpg");
  });
  it("uses approved names and keeps Tuan separate from Tung", () => {
    const members = obscuraTeams.flatMap((t) => t.members);
    const name = (id: string) => members.find((m) => m.id === id)?.name;
    expect(name("1327372-1")).toBe("Kiaan Sharma");
    expect(name("1314127-1")).toBe("Vetrila Andrei");
    expect(name("1319920-1")).toBe("Swethan");
    expect(name("1323747-1")).toBe("D. Lidiya");
    expect(name("1327319-1")).toBe("Nguyen Vo Duy Tuan");
    expect(name("1315471-1")).toBeNull();
  });
});
