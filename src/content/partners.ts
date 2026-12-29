/**
 * Partner logos for the homepage grid.
 *
 * List only organisations KARMA is building with and that have approved the use
 * of their logo in writing. Logos show in their owners' official colours on
 * white, so supply the dark or full-colour version and do not restyle it.
 */
export type Partner = {
  name: string;
  /** File in /public/images/partners. Without one, the name is set in type. */
  logo?: string;
  /** Height classes, tuned so wide wordmarks and square emblems look balanced. */
  size?: string;
};

export const partners: Partner[] = [
  {
    name: "Nigeria Data Protection Commission",
    logo: "/images/partners/ndpc.png",
    size: "h-16 md:h-20",
  },
  // TODO(owner): add Interswitch's current official logo file.
  { name: "Interswitch" },
  { name: "Whisper360", logo: "/images/partners/whisper360.svg", size: "h-7 md:h-9" },
  { name: "AethexAI", logo: "/images/partners/aethexai.svg", size: "h-5 md:h-6" },
  { name: "Google Developer Groups", logo: "/images/partners/gdg.svg", size: "h-4 md:h-5" },
];
