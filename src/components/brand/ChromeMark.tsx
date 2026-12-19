"use client";

import { ChromeObject } from "@/components/canvasui/ChromeObject";

/**
 * The logomark cast in liquid chrome. Used in the hero and at the centre of
 * the footer; the parent sizes it and the canvas fills that box.
 *
 * ChromeObject hard-codes `position: relative` on its wrapper, so height has
 * to come from the parent rather than from an `absolute inset-0` class.
 * `highlight` stays greyscale — a coloured studio panel would put a hue into
 * the reflections.
 */
export function ChromeMark({
  scale = 3,
  yOffset = 0,
  cameraDistance = 4.2,
}: {
  scale?: number;
  yOffset?: number;
  cameraDistance?: number;
}) {
  return (
    <ChromeObject
      src="/images/brand/karma-mark-white.svg"
      className="h-full w-full"
      scale={scale}
      autoRotate={false}
      roughness={0.08}
      streaks={0.25}
      dispersion={0.3}
      tint=""
      flow={0.5}
      cursorInfluence={1}
      environmentIntensity={1.15}
      highlight="#8d8d8b"
      flowSpeed={0.4}
      flowScale={1.5}
      depth={0.12}
      bevel={0.1}
      floatIntensity={1}
      rotationIntensity={1}
      floatSpeed={2}
      orbit={false}
      zoom={false}
      fov={50}
      cameraDistance={cameraDistance}
      xOffset={0}
      yOffset={yOffset}
    />
  );
}
