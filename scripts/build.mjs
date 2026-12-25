#!/usr/bin/env node
/**
 * 构建脚本：将 src/dict.js 与 src/runtime.js 打包为：
 * 1. dist/hf-zh-cn.js                  —— 本地补丁注入脚本（单文件、零依赖）
 * 2. userscript/hyperframes-zh-cn.user.js —— 浏览器油猴脚本（Tampermonkey / Violentmonkey）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const dictSrc = fs.readFileSync(path.join(ROOT, "src/dict.js"), "utf8")
  .replace(/export\s+const\s+/g, "const ");
const catalogDictSrc = fs.readFileSync(path.join(ROOT, "src/catalog-dict.js"), "utf8")
  .replace(/export\s+const\s+/g, "const ");
const runtimeSrc = fs.readFileSync(path.join(ROOT, "src/runtime.js"), "utf8")
  .replace(/export\s+function\s+/g, "function ");

const bundleBody = `/* HyperFrames Studio 简体中文汉化包 v${pkg.version} | Apache-2.0 */
(function () {
  "use strict";

${dictSrc}

${catalogDictSrc}

  const MERGED_DICT = Object.assign({}, CATALOG_DICT, EXACT_DICT);

${runtimeSrc}

  initHyperFramesZhCN(MERGED_DICT, REGEX_RULES);
})();
`;

const userscriptHeader = `// ==UserScript==
// @name         HyperFrames Studio 简体中文汉化包
// @namespace    https://github.com/fyzm-zhang/hyperframes-zh
// @homepageURL  https://github.com/fyzm-zhang/hyperframes-zh
// @supportURL   https://github.com/fyzm-zhang/hyperframes-zh/issues
// @version      ${pkg.version}
// @description  为 HyperFrames Studio（本地预览 localhost 与在线版）提供无侵入式简体中文界面汉化，支持右下角中英实时切换。
// @author       fyzm-zhang
// @license      Apache-2.0
// @match        http://localhost:3000/*
// @match        http://localhost:3001/*
// @match        http://localhost:3002/*
// @match        http://localhost:3003/*
// @match        http://localhost:3004/*
// @match        http://127.0.0.1:3000/*
// @match        http://127.0.0.1:3001/*
// @match        http://127.0.0.1:3002/*
// @match        https://hyperframes.studio/*
// @match        https://*.hyperframes.studio/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

`;

fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.mkdirSync(path.join(ROOT, "userscript"), { recursive: true });

fs.writeFileSync(path.join(ROOT, "dist/hf-zh-cn.js"), bundleBody, "utf8");
fs.writeFileSync(
  path.join(ROOT, "userscript/hyperframes-zh-cn.user.js"),
  userscriptHeader + bundleBody,
  "utf8"
);

// 统计词条数
const uiCount = (dictSrc.match(/^\s+"[^"]+":\s*"/gm) || []).length;
const catalogCount = (catalogDictSrc.match(/^\s+"[^"]+":\s*"/gm) || []).length;
const regexCount = (dictSrc.match(/^\s+\[\//gm) || []).length;
console.log(`✓ 构建完成 v${pkg.version}`);
console.log(`  - 界面词条：${uiCount} 条 | 组件库词条：${catalogCount} 条 | 动态正则：${regexCount} 条`);
console.log(`  - dist/hf-zh-cn.js (${(bundleBody.length / 1024).toFixed(1)} KB)`);
console.log(`  - userscript/hyperframes-zh-cn.user.js`);
