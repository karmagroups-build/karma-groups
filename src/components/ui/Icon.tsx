import type { CSSProperties } from "react";
import {
  IconRulerPen,
  IconCodeEditor,
  IconClipboardCheck,
  IconBot2,
  IconGearKeyhole,
  IconCloudUpload,
  IconMagnifier,
  IconHammer,
  IconRocket,
  IconRefresh,
  IconAppStack,
  IconConnections,
  IconRoadmap,
  IconLayers,
  IconSitemap,
  IconTeam,
  IconShapes,
  IconGauge,
} from "nucleo-glass";
import { solarIcons, type SolarIconName } from "@/lib/solar-icons.generated";
import { cx } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Nucleo Glass — used large, for the six pillars and the six stages.  */
/* ------------------------------------------------------------------ */

const GLASS = {
  RulerPen: IconRulerPen,
  CodeEditor: IconCodeEditor,
  ClipboardCheck: IconClipboardCheck,
  Bot2: IconBot2,
  GearKeyhole: IconGearKeyhole,
  CloudUpload: IconCloudUpload,
  Magnifier: IconMagnifier,
  Hammer: IconHammer,
  Rocket: IconRocket,
  Refresh: IconRefresh,
  AppStack: IconAppStack,
  Connections: IconConnections,
  Roadmap: IconRoadmap,
  Layers: IconLayers,
  Sitemap: IconSitemap,
  Team: IconTeam,
  Shapes: IconShapes,
  Gauge: IconGauge,
} as const;

export type GlassIconName = keyof typeof GLASS;

/**
 * Greyscale override for the glass gradients. The brand has no accent hue, so
 * the icons are tuned to the KARMA ramp rather than Nucleo's default slate.
 */
const GLASS_STYLE = {
  "--nc-gradient-1-color-1": "#c0c0be",
  "--nc-gradient-1-color-2": "#4b4b49",
  "--nc-gradient-2-color-1": "#ffffffcc",
  "--nc-gradient-2-color-2": "#c0c0be99",
  "--nc-light": "#ffffff",
} as CSSProperties;

export function GlassIcon({
  name,
  size = 32,
  className,
  title,
}: {
  name: GlassIconName;
  size?: number;
  className?: string;
  title?: string;
}) {
  const Cmp = GLASS[name];
  return (
    <Cmp
      size={size}
      className={className}
      style={GLASS_STYLE}
      /* Each icon defines gradients by id; a per-name prefix keeps two
         instances on the same page from colliding. */
      uniqueId={`k-${name}-`}
      {...(title ? { title } : { "aria-hidden": true })}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Solar — small line icons for affordances. Bundled offline.          */
/* ------------------------------------------------------------------ */

export function SolarIcon({
  name,
  className,
  size = 16,
  title,
}: {
  name: SolarIconName;
  className?: string;
  size?: number;
  title?: string;
}) {
  const icon = solarIcons[name];
  return (
    <svg
      viewBox={`0 0 ${icon.width} ${icon.height}`}
      width={size}
      height={size}
      className={cx("shrink-0", className)}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      /* Body comes from our own generated module, not from user input. */
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
