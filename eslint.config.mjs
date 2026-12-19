import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated: regenerate with `npm run icons`.
    "src/lib/solar-icons.generated.ts",
  ]),
  {
    // Vendored from React Bits and kept close to upstream so it can be
    // re-synced. Its render-time ref reads are deliberate in that design;
    // rewriting them here would make future updates a merge problem.
    files: ["src/components/fx/PixelTransition.tsx"],
    rules: {
      "react-hooks/refs": "off",
    },
  },
]);

export default eslintConfig;
