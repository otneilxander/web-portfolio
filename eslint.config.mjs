import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const noComments = {
  meta: {
    type: "suggestion",
    docs: { description: "Disallow comments in source code" },
    schema: [],
    messages: {
      noComments:
        "Comments go stale and get used to justify shortcuts. Fix the root cause instead: rename things, extract a well-named function or encode the constraint in a type, then delete this comment. Suppression directives are banned too, so fix the error they hide.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type === "Shebang") continue;
          context.report({ loc: comment.loc, messageId: "noComments" });
        }
      },
    };
  },
};

const maxFileLines = {
  meta: {
    type: "suggestion",
    docs: { description: "Limit the number of lines in a file" },
    schema: [
      {
        type: "object",
        properties: { max: { type: "integer", minimum: 1 } },
        required: ["max"],
        additionalProperties: false,
      },
    ],
    messages: {
      tooLong:
        "This file has {{actual}} lines and the limit is {{max}}. Split it by responsibility into focused modules or components. Do not compress formatting or move code into arbitrary helper files to get under the limit.",
    },
  },
  create(context) {
    const [{ max }] = context.options;

    return {
      Program() {
        const { lines } = context.sourceCode;
        const actual = lines.at(-1) === "" ? lines.length - 1 : lines.length;
        if (actual <= max) return;

        context.report({
          loc: {
            start: { line: max + 1, column: 0 },
            end: { line: actual, column: lines[actual - 1].length },
          },
          messageId: "tooLong",
          data: { actual, max },
        });
      },
    };
  },
};

const noUseEffectMessage =
  "useEffect is banned. Fix the root cause instead: derive values during render, respond to user actions in event handlers, fetch data in Server Components, reset state with a key prop, or subscribe to external stores with useSyncExternalStore.";

const useEffectSelectors = [
  "ImportSpecifier[imported.name='useEffect']",
  "MemberExpression[property.name='useEffect']",
  "MemberExpression[property.value='useEffect']",
  "ObjectPattern > Property[key.name='useEffect']",
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    linterOptions: { noInlineConfig: true },
    plugins: {
      local: {
        rules: {
          "max-file-lines": maxFileLines,
          "no-comments": noComments,
        },
      },
    },
    rules: {
      "local/max-file-lines": ["error", { max: 300 }],
      "local/no-comments": "error",
      "no-restricted-syntax": [
        "error",
        ...useEffectSelectors.map((selector) => ({
          selector,
          message: noUseEffectMessage,
        })),
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
