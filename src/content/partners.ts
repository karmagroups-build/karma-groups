/**
 * Partner logos for the homepage grid.
 *
 * Every entry below is a placeholder mark, not a real organisation. Replace
 * each with a partner who has approved the use of their logo in writing, and
 * drop the SVG into /public/images/partners. Logos render in black on white,
 * so supply a single-colour SVG.
 */
export type Partner = {
  name: string;
  logo: string;
};

export const partners: Partner[] = [
  { name: "Northwind", logo: "/images/partners/northwind.svg" },
  { name: "Lumen", logo: "/images/partners/lumen.svg" },
  { name: "Arcline", logo: "/images/partners/arcline.svg" },
  { name: "Vertex Labs", logo: "/images/partners/vertex.svg" },
  { name: "Halcyon", logo: "/images/partners/halcyon.svg" },
  { name: "Meridian", logo: "/images/partners/meridian.svg" },
  { name: "Juniper", logo: "/images/partners/juniper.svg" },
  { name: "Corvid", logo: "/images/partners/corvid.svg" },
];
