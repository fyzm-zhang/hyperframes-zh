#!/usr/bin/env node
/**
 * HyperFrames Studio 简体中文汉化补丁管理工具
 * 用法：
 *   node bin/hf-zh.mjs apply [--target <studio目录>]   一键汉化本机所有检测到的 HyperFrames Studio
 *   node bin/hf-zh.mjs restore [--target <studio目录>] 一键无损还原为英文原版
 *   node bin/hf-zh.mjs status [--target <studio目录>]  查看当前汉化状态与安装路径
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BUNDLE_PATH = path.join(ROOT, "dist/hf-zh-cn.js");
const INJECT_TAG = '    <script src="/assets/hf-zh-cn.js"></script>';
const INJECT_MARKER = "/assets/hf-zh-cn.js";

function printHelp() {
  console.log(`
HyperFrames Studio 简体中文汉化工具（hf-zh）

用法:
  node bin/hf-zh.mjs apply   [--target <目录>]   安装简体中文汉化包（自动备份原文件）
  node bin/hf-zh.mjs restore [--target <目录>]   还原为英文原版
  node bin/hf-zh.mjs status  [--target <目录>]   查看本机 HyperFrames Studio 路径与汉化状态

说明:
  不传 --target 时，会自动扫描以下位置的 hyperframes/dist/studio：
  1. ~/.npm/_npx/*/node_modules/hyperframes/dist/studio
  2. 全局 npm 安装目录（npm root -g）
  3. 当前工作目录 node_modules/hyperframes/dist/studio
`);
}

function discoverStudioDirs(explicitTarget) {
  if (explicitTarget) {
    const resolved = path.resolve(explicitTarget);
    const candidates = [
      resolved,
      path.join(resolved, "dist/studio"),
      path.join(resolved, "node_modules/hyperframes/dist/studio")
    ];
    for (const c of candidates) {
      if (fs.existsSync(path.join(c, "index.html"))) return [c];
    }
    throw new Error(`未在指定路径找到 HyperFrames Studio 的 index.html：${explicitTarget}`);
  }

  const found = new Set();

  // 1. 扫描 ~/.npm/_npx 缓存
  const npxRoot = path.join(os.homedir(), ".npm", "_npx");
  if (fs.existsSync(npxRoot)) {
    for (const entry of fs.readdirSync(npxRoot)) {
      const studioDir = path.join(npxRoot, entry, "node_modules", "hyperframes", "dist", "studio");
      if (fs.existsSync(path.join(studioDir, "index.html"))) {
        found.add(studioDir);
      }
    }
  }

  // 2. 扫描全局 npm root
  try {
    const globalRoot = execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    const globalStudio = path.join(globalRoot, "hyperframes", "dist", "studio");
    if (fs.existsSync(path.join(globalStudio, "index.html"))) {
      found.add(globalStudio);
    }
  } catch {
    // 忽略 npm 不可用的情况
  }

  // 3. 当前目录 node_modules
  const localStudio = path.join(process.cwd(), "node_modules", "hyperframes", "dist", "studio");
  if (fs.existsSync(path.join(localStudio, "index.html"))) {
    found.add(localStudio);
  }

  return Array.from(found);
}

function getTargetArg(args) {
  const idx = args.indexOf("--target");
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return null;
}

function applyToDir(studioDir) {
  if (!fs.existsSync(BUNDLE_PATH)) {
    throw new Error("未找到 dist/hf-zh-cn.js，请先运行 `npm run build`。");
  }
  const indexHtmlPath = path.join(studioDir, "index.html");
  const backupPath = path.join(studioDir, "index.html.hf-zh.bak");
  const assetsDir = path.join(studioDir, "assets");
  const targetJsPath = path.join(assetsDir, "hf-zh-cn.js");
  const legacyJsPath = path.join(studioDir, "hf-zh-cn.js");

  // 清理旧路径（如有）
  if (fs.existsSync(legacyJsPath)) fs.unlinkSync(legacyJsPath);

  // 复制汉化脚本到 Studio 的 assets/ 目录（确保静态资源路由可访问）
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.copyFileSync(BUNDLE_PATH, targetJsPath);

  let html = fs.readFileSync(indexHtmlPath, "utf8");
  if (!fs.existsSync(backupPath)) {
    fs.writeFileSync(backupPath, html, "utf8");
  }

  // 替换旧版 /hf-zh-cn.js 引用
  html = html.replace(/\s*<script src="\/hf-zh-cn\.js"><\/script>\s*/g, "\n");

  if (!html.includes(INJECT_MARKER)) {
    if (html.includes("</body>")) {
      html = html.replace("</body>", `${INJECT_TAG}\n  </body>`);
    } else {
      html += `\n${INJECT_TAG}\n`;
    }
    fs.writeFileSync(indexHtmlPath, html, "utf8");
    console.log(`✓ 已汉化：${studioDir}`);
  } else {
    console.log(`✓ 已更新汉化脚本：${studioDir}`);
  }
}

function restoreDir(studioDir) {
  const indexHtmlPath = path.join(studioDir, "index.html");
  const backupPath = path.join(studioDir, "index.html.hf-zh.bak");
  const targetJsPath = path.join(studioDir, "assets", "hf-zh-cn.js");
  const legacyJsPath = path.join(studioDir, "hf-zh-cn.js");

  if (fs.existsSync(backupPath)) {
    fs.copyFileSync(backupPath, indexHtmlPath);
    fs.unlinkSync(backupPath);
  } else if (fs.existsSync(indexHtmlPath)) {
    const html = fs.readFileSync(indexHtmlPath, "utf8")
      .replace(/\s*<script src="\/(?:assets\/)?hf-zh-cn\.js"><\/script>\s*/g, "\n");
    fs.writeFileSync(indexHtmlPath, html, "utf8");
  }

  if (fs.existsSync(targetJsPath)) fs.unlinkSync(targetJsPath);
  if (fs.existsSync(legacyJsPath)) fs.unlinkSync(legacyJsPath);
  console.log(`✓ 已还原英文原版：${studioDir}`);
}

function statusOfDir(studioDir) {
  const indexHtmlPath = path.join(studioDir, "index.html");
  const targetJsPath = path.join(studioDir, "assets", "hf-zh-cn.js");
  const html = fs.readFileSync(indexHtmlPath, "utf8");
  const patched = html.includes(INJECT_MARKER) && fs.existsSync(targetJsPath);
  console.log(`- [${patched ? "已汉化" : "英文原版"}] ${studioDir}`);
}

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "-h" || cmd === "--help") {
  printHelp();
  process.exit(0);
}

try {
  const dirs = discoverStudioDirs(getTargetArg(args));
  if (dirs.length === 0) {
    console.error("⚠ 未自动检测到本机 HyperFrames Studio 安装目录。");
    console.error("  请先运行一次 `npx hyperframes preview`，或通过 `--target <hyperframes/dist/studio>` 手动指定路径。");
    process.exit(1);
  }

  if (cmd === "apply") {
    dirs.forEach(applyToDir);
    console.log("\n提示：刷新或重新打开 HyperFrames Studio 页面即可看到简体中文界面（右下角可随时切换中/英）。");
  } else if (cmd === "restore") {
    dirs.forEach(restoreDir);
  } else if (cmd === "status") {
    console.log(`检测到 ${dirs.length} 个 HyperFrames Studio 安装目录：`);
    dirs.forEach(statusOfDir);
  } else {
    console.error(`未知命令：${cmd}`);
    printHelp();
    process.exit(1);
  }
} catch (err) {
  console.error(`✗ 失败：${err.message}`);
  process.exit(1);
}
