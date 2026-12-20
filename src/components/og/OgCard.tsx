"use client";

import ParticleRays from "@/components/fx/ParticleRays";
import { ChromeMark } from "@/components/brand/ChromeMark";

/**
 * Share card: the name sits large on the left, the chrome mark holds the
 * right, and a short line under it says who KARMA Groups are.
 */
export function OgCard({ wordmark }: { wordmark: string }) {
  const groups = wordmark.length > 6;

  return (
    <div
      id="og-card"
      className="relative aspect-[1200/630] w-[min(1200px,calc(100vw-24px))] overflow-hidden bg-black text-white [container-type:inline-size]"
    >
      {/* cqw resolves against an ancestor container, so the inset lives on this child. */}
      <div className="chamfer-br absolute inset-[1cqw] overflow-hidden bg-graphite [--cut:3cqw]">
        <div className="absolute inset-0">
          <ParticleRays
            color="#c0c0be"
            particleColor="#8d8d8b"
            intensity={0.95}
            spread={1.45}
            length={1.85}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={12000}
            sparkle={0.7}
            rippleStrength={0.55}
            intro={false}
          />
        </div>

        <div className="pointer-events-none absolute top-[2%] right-[-2%] z-[1] h-[58%] w-[48%]">
          <ChromeMark scale={3.15} />
        </div>

        <p
          className="absolute bottom-[4.6cqw] left-[3.6cqw] z-[2] font-medium leading-[0.84] tracking-[-0.06em] text-white"
          style={{ fontSize: groups ? "11.6cqw" : "20cqw" }}
        >
          {groups ? (
            <>
              KARMA
              <br />
              GROUPS
            </>
          ) : (
            wordmark
          )}
        </p>

        <p className="absolute right-[4.2cqw] bottom-[5.4cqw] z-[2] max-w-[32cqw] text-right text-[2.15cqw] leading-[1.3] font-light tracking-[-0.015em] text-light">
          Technology agency
          <br />
          and product studio
        </p>
      </div>
    </div>
  );
}
