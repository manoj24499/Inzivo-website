import next from "eslint-config-next";
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

/**
 * eslint-config-next ships flat config arrays in Next 16, so they're spread
 * directly rather than wrapped in FlatCompat.
 */
const eslintConfig = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  ...next,
  ...coreWebVitals,
  ...typescript,
];

export default eslintConfig;
