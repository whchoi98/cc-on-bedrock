import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  {
    rules: {
      // New in eslint-plugin-react-hooks 7. Existing pages fetch on mount this way.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];

export default eslintConfig;
