import type { CSSProperties } from "react";
import { bodTermGroups, type Member } from "./data";

import { UnitExCom } from "@/components/sections/unit/excom";
import { UnitPeople } from "@/components/sections/unit/people";
import { INITIAL_BOD_TERMS, INITIAL_UNITS } from "@/lib/srs-data";

/**
 * Executive committee for the IEEE Student Branch (sb):
 * Renders confirmed branch advisors followed by `UnitExCom` with the active
 * and archived terms selector and hierarchical committee groups.
 */
export function LandingCommittee() {
  const sbUnit = INITIAL_UNITS.find((u) => u.id === "sb");
  const advisors: readonly Member[] =
    sbUnit?.advisors.map((a) => ({
      name: a.name,
      role: a.designation,
      email: `${a.name.split(" ").pop()?.toLowerCase() ?? "advisor"}@ieeeuwu.org`,
      imageUrl: a.imageUrl,
    })) ?? [];

  const currentBodTerm = INITIAL_BOD_TERMS.find(
    (t) => t.unitId === "sb" && t.state === "current",
  );
  const {
    seniorGroups: currentSeniorGroups,
    juniorGroups: currentJuniorGroups,
  } = bodTermGroups(currentBodTerm?.members ?? []);

  const pastTerms = INITIAL_BOD_TERMS.filter(
    (t) => t.unitId === "sb" && t.state === "past",
  ).map((t) => ({
    id: t.id,
    label: t.termLabel,
    ...bodTermGroups(t.members),
  }));

  return (
    <section
      id="committee"
      data-land="committee"
      className="branch-committee"
      style={
        {
          "--unit-brand": "#00629B",
          "--unit-ink": "#00629B",
          "--unit-tint": "#00629B14",
          "--unit-line": "#00629B40",
          "--unit-hover": "#00629B2E",
        } as CSSProperties
      }
    >
      <div className="wrap">
        <h2>Executive committee</h2>
        {advisors.length > 0 ? (
          <UnitPeople
            groups={[
              { label: "Branch counselor & advisors", rows: [advisors] },
            ]}
          />
        ) : null}
        <UnitExCom
          currentLabel={currentBodTerm?.termLabel ?? "2025/2026"}
          currentSenior={currentSeniorGroups}
          currentJunior={currentJuniorGroups}
          terms={pastTerms}
        />
      </div>
    </section>
  );
}
