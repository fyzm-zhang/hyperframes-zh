/**
 * HyperFrames Studio 运行时简体中文汉化引擎
 * 特点：
 * 1. 基于 MutationObserver，跨版本免疫 HyperFrames 前端打包 hash 变化
 * 2. 严格跳过视频预览 iframe、代码编辑器与用户输入区，绝不污染视频画布
 * 3. 内置右下角「中 / EN」实时无刷新切换开关，状态持久化到 localStorage
 */
export function initHyperFramesZhCN(EXACT_DICT, REGEX_RULES) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__HF_ZH_CN_LOADED__) return;
  window.__HF_ZH_CN_LOADED__ = true;

  const STORAGE_KEY = "hf-zh-cn-enabled";
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA", "KBD"]);
  const SKIP_SELECTOR = ".monaco-editor, .cm-editor, [contenteditable='true'], [data-composition-id], [data-hf-zh-ignore]";
  const TRANSLATABLE_ATTRS = ["placeholder", "title", "aria-label"];

  // 保存英文原文，支持无刷新随时切回英文
  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  const trackedTexts = new Set();
  const trackedElements = new Set();

  let enabled = localStorage.getItem(STORAGE_KEY) !== "false";
  let isApplying = false;

  // 预建小写兜底索引（精确命中优先，其次忽略大小写但仅限长度 >= 4 的词条防误伤）
  const lowerDict = new Map();
  for (const [k, v] of Object.entries(EXACT_DICT)) {
    if (k.length >= 4 && !lowerDict.has(k.toLowerCase())) {
      lowerDict.set(k.toLowerCase(), v);
    }
  }

  function translateText(raw) {
    if (!raw || typeof raw !== "string") return raw;
    const match = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return raw;
    const [, lead, core, trail] = match;
    if (!core || core.length > 160) return raw;
    // 纯数字、时间码、路径、URL 直接跳过
    if (/^[\d\s:.,%+\-xX/]+$/.test(core)) return raw;
    if (/^(https?:\/\/|\/|\.\/|~\/)/.test(core)) return raw;

    // 1. 精确匹配
    if (Object.prototype.hasOwnProperty.call(EXACT_DICT, core)) {
      return lead + EXACT_DICT[core] + trail;
    }

    // 2. 去掉末尾冒号或省略号再尝试精确匹配
    if (core.endsWith(":") && Object.prototype.hasOwnProperty.call(EXACT_DICT, core.slice(0, -1))) {
      return lead + EXACT_DICT[core.slice(0, -1)] + "：" + trail;
    }
    if (core.endsWith("...") && Object.prototype.hasOwnProperty.call(EXACT_DICT, core.slice(0, -3))) {
      return lead + EXACT_DICT[core.slice(0, -3)] + "..." + trail;
    }

    // 3. 动态正则句式匹配
    for (let i = 0; i < REGEX_RULES.length; i++) {
      const [re, rep] = REGEX_RULES[i];
      if (re.test(core)) {
        return lead + core.replace(re, rep) + trail;
      }
    }

    // 4. 忽略大小写兜底（仅对非全大写缩写词）
    if (core.length >= 4 && core !== core.toUpperCase()) {
      const hit = lowerDict.get(core.toLowerCase());
      if (hit) return lead + hit + trail;
    }

    return raw;
  }

  function shouldSkipElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest && el.closest(SKIP_SELECTOR)) return true;
    return false;
  }

  function processTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const parent = node.parentElement;
    if (!parent || shouldSkipElement(parent)) return;

    const current = node.nodeValue;
    if (!current || !current.trim()) return;

    if (!enabled) {
      if (origTextMap.has(node)) {
        const orig = origTextMap.get(node);
        if (current !== orig) node.nodeValue = orig;
      }
      return;
    }

    // 如果文本被 React 更新成新的英文内容，同步刷新原文记录
    const translated = translateText(current);
    if (translated !== current) {
      if (!origTextMap.has(node) || current !== translateText(origTextMap.get(node))) {
        origTextMap.set(node, current);
      }
      trackedTexts.add(node);
      node.nodeValue = translated;
    }
  }

  function processElementAttrs(el) {
    if (!el || el.nodeType !== 1 || shouldSkipElement(el)) return;
    let attrRecord = origAttrMap.get(el);

    for (const attr of TRANSLATABLE_ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const val = el.getAttribute(attr);
      if (!val) continue;

      if (!enabled) {
        if (attrRecord && Object.prototype.hasOwnProperty.call(attrRecord, attr)) {
          if (val !== attrRecord[attr]) el.setAttribute(attr, attrRecord[attr]);
        }
        continue;
      }

      const translated = translateText(val);
      if (translated !== val) {
        if (!attrRecord) {
          attrRecord = {};
          origAttrMap.set(el, attrRecord);
        }
        if (!Object.prototype.hasOwnProperty.call(attrRecord, attr)) {
          attrRecord[attr] = val;
        }
        trackedElements.add(el);
        el.setAttribute(attr, translated);
      }
    }
  }

  function walkNode(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root);
      return;
    }
    if (root.nodeType !== 1) return;
    if (shouldSkipElement(root)) return;

    processElementAttrs(root);

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(n) {
          if (n.nodeType === 1 && shouldSkipElement(n)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let cur = walker.nextNode();
    while (cur) {
      if (cur.nodeType === 3) processTextNode(cur);
      else if (cur.nodeType === 1) processElementAttrs(cur);
      cur = walker.nextNode();
    }
  }

  function applyFullTree() {
    if (!document.body) return;
    isApplying = true;
    try {
      if (enabled) {
        document.documentElement.lang = "zh-CN";
        if (document.title === "HyperFrames Studio") {
          document.title = "HyperFrames Studio · 中文版";
        }
        walkNode(document.body);
      } else {
        document.documentElement.lang = "en";
        if (document.title === "HyperFrames Studio · 中文版") {
          document.title = "HyperFrames Studio";
        }
        for (const t of trackedTexts) {
          if (origTextMap.has(t) && t.isConnected) {
            t.nodeValue = origTextMap.get(t);
          }
        }
        for (const el of trackedElements) {
          if (!el.isConnected) continue;
          const rec = origAttrMap.get(el);
          if (!rec) continue;
          for (const [k, v] of Object.entries(rec)) {
            el.setAttribute(k, v);
          }
        }
      }
    } finally {
      isApplying = false;
    }
  }

  // 创建右下角轻量中英切换开关
  function mountToggleBadge() {
    if (!document.body || document.getElementById("hf-zh-cn-toggle")) return;
    const btn = document.createElement("button");
    btn.id = "hf-zh-cn-toggle";
    btn.type = "button";
    btn.setAttribute("data-hf-zh-ignore", "true");
    btn.title = "切换 HyperFrames 界面语言（简体中文 / English）";
    Object.assign(btn.style, {
      position: "fixed",
      right: "14px",
      bottom: "14px",
      zIndex: "2147483640",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 11px",
      borderRadius: "999px",
      border: "1px solid rgba(128,128,128,0.35)",
      background: "rgba(20,24,33,0.82)",
      color: "#f8fafc",
      fontSize: "12px",
      fontWeight: "600",
      fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',
      cursor: "pointer",
      backdropFilter: "blur(8px)",
      boxShadow: "0 4px 14px rgba(0,0,0,0.22)",
      transition: "opacity 0.18s ease, transform 0.18s ease",
      opacity: "0.78"
    });

    const syncLabel = () => {
      btn.textContent = enabled ? "🌐 中文" : "🌐 EN";
    };
    syncLabel();

    btn.addEventListener("mouseenter", () => { btn.style.opacity = "1"; });
    btn.addEventListener("mouseleave", () => { btn.style.opacity = "0.78"; });
    btn.addEventListener("click", () => {
      enabled = !enabled;
      localStorage.setItem(STORAGE_KEY, String(enabled));
      syncLabel();
      applyFullTree();
    });

    document.body.appendChild(btn);
  }

  // 批量防抖处理动态 DOM 更新
  const pendingNodes = new Set();
  let scheduled = false;

  function flushPending() {
    scheduled = false;
    if (!enabled || pendingNodes.size === 0) {
      pendingNodes.clear();
      return;
    }
    isApplying = true;
    try {
      for (const n of pendingNodes) {
        if (n.isConnected) walkNode(n);
      }
    } finally {
      pendingNodes.clear();
      isApplying = false;
    }
  }

  function scheduleNode(node) {
    if (!enabled || !node) return;
    pendingNodes.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flushPending);
    }
  }

  function start() {
    mountToggleBadge();
    applyFullTree();

    const observer = new MutationObserver((mutations) => {
      if (isApplying || !enabled) return;
      for (const m of mutations) {
        if (m.type === "characterData") {
          scheduleNode(m.target);
        } else if (m.type === "attributes") {
          scheduleNode(m.target);
        } else if (m.type === "childList") {
          for (const added of m.addedNodes) {
            scheduleNode(added);
          }
        }
      }
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATABLE_ATTRS
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}
