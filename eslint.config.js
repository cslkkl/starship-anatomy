import js from "@eslint/js";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  // 第三方 vendor 原样入库（three.js / MediaPipe），不做代码风格检查。
  { ignores: ["node_modules/**", "vendor/**", "models/**", "screenshots/**"] },

  js.configs.recommended,

  // 服务端 / 工具脚本：Node 全局。
  {
    languageOptions: {
      globals: { ...globals.node },
    },
  },

  // 前端模块：浏览器全局（纯 ES Module + importmap）。
  {
    files: ["js/**/*.js"],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },

  {
    rules: {
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
    },
  },

  eslintConfigPrettier,
];
