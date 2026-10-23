import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "dist/**",
      "build/**",
      "storybook-static/**",
      "src/routeTree.gen.ts",
    ],
  },
  ...tseslint.configs.recommended,
  prettier,
];
