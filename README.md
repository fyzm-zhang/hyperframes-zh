# HyperFrames Studio 简体中文汉化包

为 HeyGen 开源程序化视频编辑框架 [**HyperFrames**](https://github.com/heygen-com/hyperframes) 的可视化工作室（**HyperFrames Studio**）提供无侵入式简体中文界面汉化。

## ✨ 核心特性

- **840+ 专业剪辑词条 + 动态句式规则**：覆盖顶部栏、项目与素材面板、多轨时间轴、图层与排版检查器、GSAP 动效与关键帧、调色与 LUT、音频混音（EQ/压缩/降噪/响度）、导出与分享、AI 助手协作等全界面。
- **跨版本免疫**：基于运行时 `MutationObserver` 注入，不修改官方压缩后的 JS bundle，HyperFrames 升级后只需重新执行 `apply` 即可继续生效。
- **绝不污染视频画布**：自动跳过视频预览 `iframe`、代码编辑器（Monaco/CodeMirror）与用户输入区域，保证导出的视频画面与原版 100% 一致。
- **中英实时无刷新切换**：页面右下角提供轻量化 `🌐 中文 / 🌐 EN` 按钮，随时一键切换并记住偏好。
- **两种零门槛使用方式**：支持**本地一键补丁 CLI**（可无损还原）和**浏览器油猴脚本**（无需改动任何本地文件）。

---

## 🚀 使用方式

### 方式一：本地一键汉化（推荐，适合 `hyperframes preview` 用户）

克隆仓库后运行：

```bash
git clone https://github.com/fyzm-zhang/hyperframes-zh.git
cd hyperframes-zh
npm run apply
```

脚本会自动扫描本机 `~/.npm/_npx`、全局 `npm` 及当前项目的 `hyperframes/dist/studio`，自动备份原始 `index.html` 并注入汉化脚本。刷新或重新打开 `hyperframes preview` 即可看到简体中文界面。

常用命令：

```bash
# 查看检测到的 Studio 目录与汉化状态
npm run status

# 一键无损还原为英文原版
npm run restore

# 手动指定某个 HyperFrames 安装路径
node bin/hf-zh.mjs apply --target /path/to/hyperframes/dist/studio
```

### 方式二：浏览器油猴脚本（零改动本地文件，同时支持在线版）

1. 在 Chrome / Edge / Firefox 中安装 **Tampermonkey（篡改猴）** 或 **Violentmonkey（暴力猴）**。
2. 安装本仓库中的 [`userscript/hyperframes-zh-cn.user.js`](https://raw.githubusercontent.com/fyzm-zhang/hyperframes-zh/main/userscript/hyperframes-zh-cn.user.js)。
3. 打开本地 `http://localhost:3002` 或在线版 `https://hyperframes.studio`，界面自动切换为简体中文。

---

## 🛠️ 项目结构与二次开发

```text
├── bin/hf-zh.mjs                    # 一键安装 / 还原 / 状态检查 CLI
├── src/
│   ├── dict.js                      # 按模块分组的中英词典与动态正则规则（贡献词条改这里）
│   └── runtime.js                   # 零依赖运行时 DOM 汉化引擎 + 中英切换浮标
├── scripts/build.mjs                # 构建脚本
├── dist/hf-zh-cn.js                 # 构建产物：单文件注入脚本
└── userscript/hyperframes-zh-cn.user.js # 构建产物：油猴脚本
```

### 贡献新词条

如果发现 HyperFrames 新版本增加了未翻译的按钮或提示：

1. 在 `src/dict.js` 对应分组补充 `"English": "简体中文"` 词条；
2. 运行 `npm run build` 重新生成 `dist/hf-zh-cn.js` 和 `userscript/hyperframes-zh-cn.user.js`；
3. 本地 `npm run apply` 验证效果后提交 PR 即可。

---

## 📄 开源协议与说明

- **关于官方桌面端（`HyperFrames.app`）**：官方 macOS 桌面端启用了 Apple 公证签名与 `ElectronAsarIntegrity`（`app.asar` 完整性防篡改校验）。为保障安全与官方签名完整性，本汉化包**不修改桌面端 `.app` 安装包**，推荐使用本地 `hyperframes preview`（方式一）或浏览器油猴脚本（方式二）获得完整的简体中文可视化 Studio 体验。
- 本项目基于 **Apache-2.0** 协议开源，与上游 [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) 保持一致。本项目为社区第三方汉化包，不分发 HyperFrames 官方源码或商业服务。
