"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PixelTransition } from "@/components/fx/PixelTransition";
import { SolarIcon } from "@/components/ui/Icon";
import { featuredTeam, initials, type TeamMember } from "@/content/people";
import { cx } from "@/lib/utils";

/**
 * Beat 08 — People.
 *
 * A row of portraits with the bottom-right corner cut, stepped through with
 * the arrows at the top right (or swiped). The section holds as a dark
 * surface and then dissolves pixel by pixel into the invitation rising
 * underneath it.
 *
 * Portraits are sized by the viewport height so the whole row fits the held
 * screen; on a phone they take half the width each, two in view.
 */
export function People() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <PixelTransition
      id="people"
      className="text-white"
      tileColor="var(--color-black)"
      navTheme="dark"
    >
      <div className="flex h-full flex-col justify-center py-24">
        <div className="shell">
          <div className="flex items-end justify-between gap-8">
            <h2 className="t-2xl max-w-[16ch] text-balance">
              Made by people who care about the outcome.
            </h2>
            <div className="flex shrink-0 gap-2">
              <ArrowButton label="Previous" disabled={edges.start} onClick={() => step(-1)} flip />
              <ArrowButton label="Next" disabled={edges.end} onClick={() => step(1)} />
            </div>
          </div>

          <ul
            ref={track}
            className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:mt-14 md:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {featuredTeam.map((member) => (
              <li key={member.name} className="w-[calc(50%-0.5rem)] shrink-0 snap-start md:w-auto">
                <Portrait member={member} />
                <h3 className="t-lg mt-5">{member.name}</h3>
                <p className="t-md mt-1 text-light">{member.role}</p>
                {member.bio && <p className="t-sm mt-3 max-w-[22rem] text-light">{member.bio}</p>}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="t-sm mt-2 inline-flex min-h-11 items-center gap-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline"
                  >
                    LinkedIn
                    <span className="sr-only">profile of {member.name} (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PixelTransition>
  );
}

function Portrait({ member }: { member: TeamMember }) {
  return (
    <div className="chamfer-br relative aspect-[4/5] w-full overflow-hidden bg-graphite [--cut:1rem] md:h-[min(46svh,26rem)] md:w-auto md:[--cut:1.5rem]">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          fill
          sizes="(min-width: 768px) 22rem, 50vw"
          className="object-cover grayscale"
        />
      ) : (
        <div
          role="img"
          aria-label={`${member.name}, ${member.role}. Photo to come.`}
          className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,transparent_48%,rgba(255,255,255,0.06)_48%,rgba(255,255,255,0.06)_52%,transparent_52%)] bg-[length:14px_14px]"
        >
          <span aria-hidden="true" className="t-display text-white/15">
            {initials(member.name)}
          </span>
        </div>
      )}
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  flip,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="grid size-12 place-items-center rounded-sm border border-white/30 transition-[border-color,opacity] duration-300 hover:border-white disabled:pointer-events-none disabled:opacity-30"
    >
      <span className="sr-only">{label}</span>
      <SolarIcon name="arrow-right-linear" size={20} className={cx(flip && "rotate-180")} />
    </button>
  );
}
