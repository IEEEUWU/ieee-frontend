"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";

import { PendingCard } from "./section";
import { UnitPeople, type MemberGroup } from "./people";

/** One term of office: the committee the 15-seat skeleton produced that year. */
export type ExComTerm = {
  readonly id: string;
  /** Display label for the selector, e.g. "2025 / 2026". */
  readonly label: string;
  readonly groups?: readonly MemberGroup[];
  readonly seniorGroups?: readonly MemberGroup[];
  readonly juniorGroups?: readonly MemberGroup[];
};

const CURRENT = "current";

/**
 * The Executive Committee block of the Committee section: the current
 * members and their archived terms behind one selector, supporting distinct
 * Junior and Senior committee tiers under current and archived terms (FR-BOD-02).
 */
export function UnitExCom({
  currentLabel,
  current,
  currentSenior,
  currentJunior,
  terms,
}: {
  /** Year of the session in office, e.g. "2026 / 2027". */
  currentLabel: string;
  current?: readonly MemberGroup[];
  currentSenior?: readonly MemberGroup[];
  currentJunior?: readonly MemberGroup[];
  terms: readonly ExComTerm[];
}) {
  const [termId, setTermId] = useState<string>(CURRENT);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDropdownOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        dropdownRef.current?.querySelector("button")?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  const selectedTerm =
    termId === CURRENT ? null : terms.find((term) => term.id === termId);

  const termOptions = [
    { id: CURRENT, label: currentLabel, badge: "Current", isCurrent: true },
    ...terms.map((term) => ({
      id: term.id,
      label: term.label,
      badge: "Archived",
      isCurrent: false,
    })),
  ];
  const activeOption =
    termOptions.find((opt) => opt.id === termId) ?? termOptions[0];

  // Resolve senior and junior groups for current or selected term
  const seniorGroups =
    termId === CURRENT
      ? (currentSenior ?? current ?? [])
      : (selectedTerm?.seniorGroups ?? selectedTerm?.groups ?? []);

  const juniorGroups =
    termId === CURRENT
      ? (currentJunior ?? [])
      : (selectedTerm?.juniorGroups ?? []);

  const displayedGroups: readonly MemberGroup[] = [
    ...seniorGroups,
    ...juniorGroups,
  ];

  function focusOption(index: number) {
    const options =
      dropdownRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="option"]',
      );
    if (options?.length)
      options[(index + options.length) % options.length].focus();
  }

  useEffect(() => {
    if (isDropdownOpen)
      dropdownRef.current
        ?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
        ?.focus();
  }, [isDropdownOpen]);

  return (
    <div className="roster">
      {terms.length > 0 ? (
        <div className="term-row">
          <span id="excom-term-label">Committee term</span>
          <div
            ref={dropdownRef}
            className="term-picker"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setIsDropdownOpen(false);
            }}
          >
            <button
              id="excom-term"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              aria-controls={isDropdownOpen ? "term-options" : undefined}
              aria-labelledby="excom-term-label excom-term"
              onKeyDown={(event) => {
                if (["ArrowDown", "ArrowUp"].includes(event.key)) {
                  event.preventDefault();
                  setIsDropdownOpen(true);
                }
              }}
              onClick={() => setIsDropdownOpen((prev) => !prev)}
            >
              {activeOption.label} <span>{activeOption.badge}</span>
              <CaretDown size={16} weight="bold" aria-hidden />
            </button>
            {isDropdownOpen && (
              <div
                id="term-options"
                role="listbox"
                aria-labelledby="excom-term-label"
              >
                {termOptions.map((option, index) => (
                  <button
                    key={option.id}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={option.id === termId}
                    onKeyDown={(event) => {
                      const indices: Record<string, number> = {
                        ArrowDown: index + 1,
                        ArrowUp: index - 1,
                        Home: 0,
                        End: termOptions.length - 1,
                      };
                      if (event.key in indices) {
                        event.preventDefault();
                        focusOption(indices[event.key]);
                      }
                    }}
                    onClick={() => {
                      setTermId(option.id);
                      setIsDropdownOpen(false);
                      dropdownRef.current?.querySelector("button")?.focus();
                    }}
                  >
                    {option.label} <span>{option.badge}</span>
                    {option.id === termId && <Check size={16} aria-hidden />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}

      {displayedGroups.length > 0 ? (
        <UnitPeople groups={displayedGroups} />
      ) : (
        <PendingCard title="ROSTER PENDING">
          No committee members have been recorded for the selected term yet.
        </PendingCard>
      )}
    </div>
  );
}
