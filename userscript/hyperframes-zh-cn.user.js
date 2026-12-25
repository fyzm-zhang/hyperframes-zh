// ==UserScript==
// @name         HyperFrames Studio 简体中文汉化包
// @namespace    https://github.com/fyzm-zhang/hyperframes-zh
// @homepageURL  https://github.com/fyzm-zhang/hyperframes-zh
// @supportURL   https://github.com/fyzm-zhang/hyperframes-zh/issues
// @version      0.1.0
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

/* HyperFrames Studio 简体中文汉化包 v0.1.0 | Apache-2.0 */
(function () {
  "use strict";

/**
 * HyperFrames Studio 简体中文词典（按功能模块分组，便于社区维护与 PR）
 * 适用范围：HyperFrames Studio 本地预览（hyperframes preview）与 Web/桌面端界面
 */
const EXACT_DICT = {
  // ==================== 1. 通用操作与状态 ====================
  "Add": "添加",
  "Added": "已添加",
  "All": "全部",
  "Apply": "应用",
  "Approve": "通过",
  "Back": "返回",
  "Cancel": "取消",
  "Cancelled": "已取消",
  "Clear": "清除",
  "Clear search": "清除搜索",
  "Close": "关闭",
  "Close settings": "关闭设置",
  "Collapse": "折叠",
  "Confirm": "确认",
  "Continue": "继续",
  "Continue anyway": "仍然继续",
  "Copy": "复制",
  "Copy path": "复制路径",
  "Copy values JSON": "复制参数 JSON",
  "Create": "创建",
  "Cut": "剪切",
  "Default": "默认",
  "Delete": "删除",
  "Delete?": "确认删除？",
  "Done": "完成",
  "Download": "下载",
  "Download again": "重新下载",
  "Draft": "草稿",
  "Duplicate": "复制一份",
  "Edit": "编辑",
  "Editing": "编辑中",
  "Enable": "启用",
  "Enabled": "已启用",
  "Exit": "退出",
  "Expand": "展开",
  "Export": "导出",
  "Exporting": "正在导出",
  "Export failed": "导出失败",
  "Feedback": "反馈",
  "Finish": "完成",
  "Free": "免费",
  "Go": "前往",
  "Help": "帮助",
  "Hide": "隐藏",
  "Import": "导入",
  "Install": "安装",
  "Install it": "立即安装",
  "Keep": "保留",
  "Learn more": "了解更多",
  "Loading": "加载中",
  "More": "更多",
  "New": "新建",
  "New File": "新建文件",
  "New Folder": "新建文件夹",
  "Next": "下一步",
  "No": "否",
  "None": "无",
  "Not set": "未设置",
  "Nothing": "无",
  "Nothing selected": "未选中任何项",
  "OK": "确定",
  "Off": "关",
  "On": "开",
  "Open": "打开",
  "Options": "选项",
  "Paste": "粘贴",
  "Preview": "预览",
  "Pro": "专业版",
  "Quick": "快速",
  "Redo": "重做",
  "Refresh": "刷新",
  "Reload": "重新加载",
  "Reload Studio": "重新加载工作室",
  "Remove": "移除",
  "Rename": "重命名",
  "Reset": "重置",
  "Retry": "重试",
  "Save": "保存",
  "Saved": "已保存",
  "Search": "搜索",
  "Select": "选择",
  "Send": "发送",
  "Settings": "设置",
  "Share": "分享",
  "Show": "显示",
  "Sign in": "登录",
  "Sign out": "退出登录",
  "Simplify": "简化",
  "Skip": "跳过",
  "Standard": "标准",
  "Start": "开始",
  "Stop": "停止",
  "Submit": "提交",
  "Try again": "重试",
  "Undo": "撤销",
  "Update": "更新",
  "Upload": "上传",
  "Yes": "是",
  "in use": "使用中",
  "unused": "未使用",
  "analysed": "已分析",
  "no preview": "无预览",
  "none": "无",

  // ==================== 2. 导航、面板与项目 ====================
  "Window": "窗口",
  "Renders": "渲染记录",
  "HyperFrame Lint Results": "HyperFrames 规范检查结果",
  "HyperFrames Lint Results": "HyperFrames 规范检查结果",
  "layers": "个图层",
  "layer": "个图层",
  "clips": "个片段",
  "scenes": "个场景",
  "tracks": "条轨道",
  "items": "项",
  "errors": "个错误",
  "error": "个错误",
  "warnings": "个警告",
  "warning": "个警告",
  "Your Projects": "我的项目",
  "Choose a project": "选择一个项目",
  "Project": "项目",
  "Project asset": "项目素材",
  "Assets": "素材",
  "Assets tab": "素材面板",
  "All project media": "全部项目媒体",
  "Current file media": "当前文件媒体",
  "Media": "媒体",
  "Media and fonts": "媒体与字体",
  "Adding media": "正在添加媒体",
  "Big media files": "大体积媒体文件",
  "Convert source media": "转换源媒体",
  "Drop media files here or choose files to get started": "将媒体文件拖到此处，或选择文件开始",
  "Drop media files to import": "拖放媒体文件以导入",
  "Choose files": "选择文件",
  "Search assets...": "搜索素材...",
  "Catalog": "组件库",
  "Lint": "规范检查",
  "Loading blocks…": "正在加载动效块…",
  "Search blocks": "搜索动效块",
  "Search by name, category, or tag…": "按名称、分类或标签搜索…",
  "Search by name, category, or tag...": "按名称、分类或标签搜索...",
  "Blocks browser": "动效块浏览器",
  "Browse starter scenes": "浏览起步场景",
  "Browse the motion library": "浏览动效库",
  "No blocks match your search": "没有匹配搜索结果的动效块",
  "Use this template": "使用此模板",
  "Compositions": "合成",
  "Compositions tab": "合成面板",
  "Other compositions": "其他合成",
  "Loading composition": "正在加载合成",
  "Long composition": "长合成",
  "Look at the composition": "查看合成",
  "See the composition": "查看合成",
  "Load a composition to see its element tree": "加载一个合成以查看其元素树",
  "Open a composition to manage its variables.": "打开一个合成以管理其变量。",
  "Open a composition to set up motion blur.": "打开一个合成以配置动态模糊。",
  "Files": "文件",
  "File on disk": "磁盘文件",
  "Select a file to edit": "选择一个文件进行编辑",
  "Code": "代码",
  "Design": "设计",
  "Canvas": "画布",
  "Inspector": "属性检查器",
  "Layers": "图层",
  "Layers panel": "图层面板",
  "No layers": "暂无图层",
  "Panels": "面板",
  "Show / hide this panel": "显示 / 隐藏此面板",
  "Timeline": "时间轴",
  "Variables": "变量",
  "Variables panel": "变量面板",
  "Storyboard": "故事板",
  "Storyboard page": "故事板页面",
  "Slideshow": "演示文稿",
  "Slide Inspector": "幻灯片检查器",
  "Scenes": "场景",
  "No scenes": "暂无场景",
  "No scenes found": "未找到场景",
  "Select a scene above to inspect": "请在上方选择一个场景以检查",
  "Select a scene in the Slides list": "请在幻灯片列表中选择一个场景",
  "Notes": "备注",
  "Speaker notes or script...": "演讲者备注或口播稿...",
  "For You": "为你推荐",
  "Essentials": "基础精选",
  "Social": "社交媒体",
  "Data": "数据可视化",
  "Code Animations": "代码动画",
  "Text Effects": "文字特效",
  "Transitions": "转场",
  "Overlays": "叠层",
  "VFX": "视觉特效",
  "FX": "特效",
  "Effects": "效果",
  "Terminal": "终端",

  // ==================== 3. 播放、时间轴与剪辑操作 ====================
  "Playback": "播放",
  "Play": "播放",
  "Pause": "暂停",
  "Play / Pause": "播放 / 暂停",
  "Play forward": "正向播放",
  "Play backward": "倒放",
  "Playing the preview": "正在播放预览",
  "Loop": "循环",
  "Loop playback": "循环播放",
  "Toggle loop": "切换循环播放",
  "Toggle mute": "切换静音",
  "Toggle fullscreen": "切换全屏",
  "Playback rate": "播放倍速",
  "Playback speed": "播放速度",
  "Speed": "速度",
  "Speed preset": "速度预设",
  "Slow": "慢速",
  "Slow-mo middle": "中段慢动作",
  "Ramp in": "渐入变速",
  "Ramp out": "渐出变速",
  "Ramp up": "加速曲线",
  "Ramp down": "减速曲线",
  "Freeze frame": "定格帧",
  "Jump cut": "跳剪",
  "Jump to frame": "跳转到指定帧",
  "Jump to in-point": "跳至入点",
  "Jump to out-point": "跳至出点",
  "Set in-point": "设入点",
  "Set out-point": "设出点",
  "Clear in-point": "清除入点",
  "Clear out-point": "清除出点",
  "Step 1 frame": "步进 1 帧",
  "Step 10 frames": "步进 10 帧",
  "Move the playhead": "移动播放头",
  "Move to Playhead": "移至播放头",
  "Playhead position in seconds.": "播放头位置（秒）。",
  "Work area": "工作区",
  "Time": "时间",
  "Timing": "时间安排",
  "Edit timing": "编辑时间",
  "Duration": "时长",
  "Duration in seconds.": "时长（秒）。",
  "Starts at": "开始于",
  "Start position in seconds.": "起始位置（秒）。",
  "From": "起始",
  "To": "结束",
  "In": "入点",
  "Out": "出点",
  "End": "结束",
  "Track": "轨道",
  "Clip": "片段",
  "CLIP": "片段",
  "CUT": "剪切",
  "Split": "分割",
  "Split at playhead": "在播放头处分割",
  "Split clip at playhead": "在播放头处分割片段",
  "Razor tool: split all tracks": "剃刀工具：分割所有轨道",
  "Close gap": "消除间隙",
  "Close all gaps": "消除所有间隙",
  "Link clips": "链接片段",
  "Unlink clips": "取消链接片段",
  "Turn link on": "开启链接",
  "Turn link off": "关闭链接",
  "Group": "编组",
  "Group elements": "组合元素",
  "Ungroup": "取消编组",
  "Name this group": "命名此分组",
  "Group these clips to add effects to all of them": "将这些片段编组以统一添加效果",
  "Move timeline clip": "移动时间轴片段",
  "Resize timeline clip": "调整时间轴片段时长",
  "Resize timeline clips": "批量调整时间轴片段时长",
  "Delete this clip only": "仅删除此片段",
  "Fit timeline to width": "时间轴适配窗口宽度",
  "Zoom in": "放大",
  "Zoom out": "缩小",
  "Zoom timeline to selected clips": "缩放时间轴以适配选中片段",
  "Select leftward": "向左全选",
  "Select rightward": "向右全选",
  "Select clips running at or after the playhead": "选中播放头处及之后的片段",
  "Select clips starting before the playhead": "选中播放头之前的片段",
  "Editing the timeline": "编辑时间轴",
  "Back (Esc, or double-click empty timeline)": "返回（按 Esc 或双击时间轴空白处）",
  "Add composition to timeline": "将合成添加到时间轴",
  "Add timeline asset": "添加时间轴素材",
  "Add at playhead": "在播放头处添加",
  "Add to composition at current time": "在当前时间添加到合成",
  "Media start": "媒体起始点",
  "Move into Sync": "移动到同步位置",
  "Slip into Sync": "滑动对齐同步",
  "Montage": "蒙太奇",

  // ==================== 4. 画布、图层、排版与样式属性 ====================
  "Click any element on the canvas to edit it, or drag to select several.": "点击画布上的任意元素进行编辑，或框选多个元素。",
  "Inspect one element": "检查单个元素",
  "Select an element": "选择一个元素",
  "Select an element in the preview.": "在预览画面中选择一个元素。",
  "Select a single element to edit its properties": "请选择单个元素以编辑其属性",
  "Editing properties": "编辑属性",
  "Click to rename": "点击重命名",
  "Move layer": "移动图层",
  "Resize layer": "缩放图层",
  "Rotate layer": "旋转图层",
  "Move, resize or rotate": "移动、缩放或旋转",
  "Move up": "上移一层",
  "Move down": "下移一层",
  "Bring forward": "上移一层",
  "Bring to front": "置于顶层",
  "Send backward": "下移一层",
  "Send to back": "置于底层",
  "Copy element": "复制元素",
  "Cut element": "剪切元素",
  "Paste element": "粘贴元素",
  "Delete element": "删除元素",
  "Delete selected element (no keyframe selected)": "删除选中元素（未选中关键帧时）",
  "Transform": "变换",
  "Position": "位置",
  "Pos": "位置",
  "Size": "尺寸",
  "Width": "宽度",
  "Height": "高度",
  "Scale": "缩放",
  "Rotate": "旋转",
  "Rotation": "旋转角度",
  "Angle": "角度",
  "Perspective": "透视",
  "Uniform resize": "等比缩放",
  "Resize": "调整尺寸",
  "Fit": "适配",
  "Crop": "裁剪",
  "Crop a side": "裁剪单边",
  "Drag the edges freely": "自由拖动边缘",
  "Opacity": "不透明度",
  "Alpha": "透明度",
  "Transparency": "透明度",
  "Blend": "混合模式",
  "Layout": "布局",
  "Reset layout": "重置布局",
  "Flex": "弹性布局",
  "Align": "对齐",
  "Justify": "分布对齐",
  "Direction": "方向",
  "Gap": "间距",
  "Column": "列",
  "Overflow": "溢出处理",
  "Stacking": "堆叠层级",
  "Grid options": "网格选项",
  "Grid spacing": "网格间距",
  "Snap to grid": "吸附到网格",
  "Style": "样式",
  "Edit layer style": "编辑图层样式",
  "Set an element's styles": "设置元素样式",
  "Appearance": "外观",
  "Fill": "填充",
  "Fill color": "填充颜色",
  "Solid": "纯色",
  "Gradient": "渐变",
  "Linear": "线性",
  "Radial": "径向",
  "Conic": "圆锥渐变",
  "Background": "背景",
  "Backdrop": "背景模糊",
  "BG plate": "背景底板",
  "Color": "颜色",
  "Stroke": "描边",
  "Stroke color": "描边颜色",
  "Stroke width": "描边粗细",
  "Stroke style": "描边样式",
  "Shadow": "阴影",
  "Radius": "圆角 / 半径",
  "Inset": "内边距 / 缩进",
  "Mask": "蒙版",
  "Mask inset": "蒙版内缩",
  "Feather": "羽化",
  "Shape": "形状",
  "Circle": "圆形",
  "Line": "线条",
  "Cutout": "抠像 / 镂空",
  "Text": "文字",
  "Add text": "添加文字",
  "Edit text": "编辑文字",
  "Text layers": "文字图层",
  "Set an element's text": "设置元素文本",
  "The new text content.": "新的文本内容。",
  "Text color": "文字颜色",
  "Text colour": "文字颜色",
  "Font": "字体",
  "Font family": "字体族",
  "No fonts found.": "未找到字体。",
  "Weight": "字重",
  "Bold": "粗体",
  "Italic": "斜体",
  "Underline": "下划线",
  "Line height": "行高",
  "Letter spacing": "字间距",
  "Case": "大小写",
  "Content": "内容",
  "Title": "标题",
  "Label": "标签",
  "Source": "来源",
  "Edit source": "编辑源文件",
  "Image": "图片",
  "Embedded video": "内嵌视频",
  "External URL": "外部链接",
  "Captions": "字幕",
  "Caption editing": "字幕编辑",
  "Edit captions": "编辑字幕",
  "Editing captions": "正在编辑字幕",
  "Select a caption word to edit animations": "点击单个字幕词以编辑其动效",
  "Select caption words to edit their style": "选择字幕词以编辑样式",
  "Hotspot Tool": "热点工具",
  "Make hotspot": "创建热点",
  "Hotspot label": "热点标签",
  "Hotspots on this slide": "此页上的热点",
  "Click an element on the canvas to choose the hotspot target.": "点击画布上的元素以选择热点目标。",
  "Button label...": "按钮文案...",
  "drag to move": "拖动以移动",
  "shift-click to add or remove": "按住 Shift 点击以添加或取消选择",

  // ==================== 5. 关键帧、动效与缓动 ====================
  "Animation": "动效",
  "Add an animation": "添加动效",
  "Add a new animation effect to this element": "为此元素添加新的动效",
  "Change an animation": "修改动效",
  "Remove an animation": "移除动效",
  "Edit GSAP animation": "编辑 GSAP 动效",
  "Delete GSAP animation": "删除 GSAP 动效",
  "Delete all animations for element": "删除该元素的全部动效",
  "No animations on this element yet. Add an effect below to animate it.": "该元素尚无动效，请在下方添加效果。",
  "Disabled until animation editing is applied to playback": "应用动效编辑到播放后可用",
  "When this effect plays": "此效果播放时机",
  "When this effect begins on the timeline": "此效果在时间轴上的起始时间",
  "How long this effect lasts": "此效果持续时长",
  "Entrance": "入场",
  "Motion": "运动",
  "Motion blur (Beta)": "动态模糊（测试版）",
  "Arc Motion": "弧线运动",
  "Add at least 2 position keyframes to enable arc motion.": "至少添加 2 个位置关键帧以启用弧线运动。",
  "Update arc segment": "更新弧线段",
  "Remove arc path": "移除弧线路径",
  "Move animation path": "移动运动路径",
  "Move entire animation path": "移动整条运动路径",
  "Move animated layer (group)": "移动动画图层（组）",
  "Move layer (new keyframe)": "移动图层（新建关键帧）",
  "Move layer (waypoint)": "移动图层（路径点）",
  "Move element / add keyframe": "移动元素 / 添加关键帧",
  "Add keyframe": "添加关键帧",
  "Add a keyframe": "添加一个关键帧",
  "Add / remove keyframe at playhead": "在播放头处添加 / 删除关键帧",
  "Delete Keyframe": "删除关键帧",
  "Delete selected keyframe": "删除选中关键帧",
  "Delete All Keyframes": "删除全部关键帧",
  "Remove all keyframes": "移除全部关键帧",
  "Enable keyframes": "启用关键帧",
  "Convert to keyframes": "转换为关键帧",
  "Keyframe 3D transform": "3D 变换关键帧",
  "Keyframes (when an element is selected)": "关键帧（选中元素时）",
  "Next keyframe": "下一个关键帧",
  "Previous keyframe": "上一个关键帧",
  "Per-keyframe easing": "逐关键帧缓动",
  "Ease": "缓动",
  "Ease In": "缓入",
  "Ease Out": "缓出",
  "Ease In & Out": "缓入缓出",
  "Ease In Back": "回弹缓入",
  "Ease Out Back": "回弹缓出",
  "Ease In & Out Back": "回弹缓入缓出",
  "Cubic": "三次方",
  "Cubic Ease": "三次缓动",
  "Cubic In": "三次缓入",
  "Cubic Out": "三次缓出",
  "Quad Ease": "二次缓动",
  "Quad In": "二次缓入",
  "Quad Out": "二次缓出",
  "Expo In": "指数缓入",
  "Expo Out": "指数缓出",
  "Exponential": "指数",
  "Circular Ease": "圆形缓动",
  "Quintic": "五次方",
  "Sine": "正弦",
  "Sinusoidal": "正弦曲线",
  "Bounce": "弹跳",
  "Bouncy": "强弹性",
  "Spring bounce": "弹簧回弹",
  "Stagger": "错峰级联",
  "Delay": "延迟",
  "Damping": "阻尼",
  "Wiggle amplitude": "抖动幅度",
  "Wiggle count": "抖动次数",
  "Apply ease to all segments": "将缓动应用到全部片段",
  "Apply one ease to every segment (clears per-segment overrides)": "对全部片段统一应用同一缓动（清除单段覆盖）",
  "A GSAP ease, for example power2.out.": "GSAP 缓动函数，例如 power2.out。",
  "The GSAP method to add.": "要添加的 GSAP 方法。",
  "Unroll to edit": "展开以编辑",
  "Unroll to literal tweens": "展开为显式补间动画",
  "Consolidate position writes": "合并位置写入",
  "Gesture recording": "手势录制",
  "Gesture recording (merge)": "手势录制（合并）",
  "Gesture recording (new range)": "手势录制（新区间）",
  "Gesture recording (replace set)": "手势录制（替换集合）",
  "Gesture recording modifiers": "手势录制修饰键",
  "Record gesture": "录制手势",
  "Record x / y position": "录制 X / Y 位置",
  "Record z depth": "录制 Z 轴深度",
  "Record scale": "录制缩放",
  "Record rotation": "录制旋转",
  "Record rotationX / rotationY": "录制 X / Y 轴旋转",
  "Record opacity": "录制不透明度",
  "Fragment hold-points": "片段停顿点",
  "No hold-points yet": "暂无停顿点",
  "Hold": "保持",
  "Flash in": "闪入",
  "Flash out": "闪出",

  // ==================== 6. 调色、滤镜与视觉特效 ====================
  "Color grading": "调色",
  "Reset color grading": "重置调色",
  "Color wheels": "色轮",
  "Primary": "一级调色",
  "Correction": "校正",
  "Grade": "风格调色",
  "Look": "画面风格",
  "Qualifier": "限定器（抠色）",
  "Curves": "曲线",
  "Curve": "曲线",
  "Histogram": "直方图",
  "Vectorscope": "矢量示波器",
  "RGB Parade": "RGB 分量图",
  "Refresh scopes": "刷新示波器",
  "Hold to show original": "按住对比原图",
  "SDR preview": "SDR 预览",
  "Exposure": "曝光",
  "Brightness": "亮度",
  "Contrast": "对比度",
  "Deep contrast": "高对比度",
  "Saturation": "饱和度",
  "Vibrance": "自然饱和度",
  "Warmth": "色温",
  "Tint": "色调偏移",
  "Hue": "色相",
  "Hue range": "色相范围",
  "Hue softness": "色相柔和度",
  "Hue/Hue": "色相/色相",
  "Hue/Sat": "色相/饱和度",
  "Hue/Luma": "色相/亮度",
  "Highlights": "高光",
  "Midtones": "中间调",
  "Shadows": "阴影",
  "White Point": "白场",
  "Black Point": "黑场",
  "Midpoint": "中点",
  "Sharpness": "锐度",
  "Blur": "模糊",
  "Layer blur": "图层模糊",
  "Bloom": "泛光",
  "Vignette": "暗角",
  "Vignette settings": "暗角设置",
  "Grain": "胶片颗粒",
  "Grain Size": "颗粒大小",
  "Grain settings": "颗粒设置",
  "Custom LUT": "自定义 LUT",
  "Import .cube LUT": "导入 .cube LUT",
  "Uploaded .cube LUT": "已上传的 .cube LUT",
  "Uploaded LUT": "已上传 LUT",
  "Uploaded LUTs": "已上传的 LUT 列表",
  "LUT Strength": "LUT 强度",
  "LUT strength": "LUT 强度",
  "Preset": "预设",
  "Preset strength": "预设强度",
  "Strength": "强度",
  "Intensity": "强度",
  "Amount": "数量 / 程度",
  "Invert": "反相",
  "Sepia": "复古棕褐",
  "Noir": "黑白电影",
  "Vintage wash": "复古褪色",
  "Warm daylight": "暖日光",
  "Golden Hour": "黄金时刻",
  "Arctic Night": "极夜冷蓝",
  "Amber Glow": "琥珀微光",
  "Clean studio": "洁净棚拍",
  "Deep Sea": "深海蓝",
  "Forest": "森林绿",
  "Synthwave": "合成波",
  "Vaporwave": "蒸汽波",
  "Add color selection": "添加选色",
  "Add a color selection": "添加一个选色",
  "Add secondary color selection": "添加二级选色",
  "Secondary color": "二级颜色",
  "Click a color to initialize this selection": "点击颜色以初始化选区",
  "Selection enabled": "已启用选区",
  "Selection matte": "选区遮罩",
  "Choose where to copy these color grading settings": "选择要将这些调色参数复制到哪里",
  "Copy these color grading settings to the selected scope": "将当前调色参数复制到选定范围",
  "Apply to all groups": "应用到所有分组",
  "Pixelate": "像素化",
  "Retro & Glitch": "复古与故障",
  "Digital Glitch": "数字故障",
  "Film Artifacts": "胶片瑕疵",
  "Tape Damage": "磁带损伤",
  "Tape Noise": "磁带底噪",
  "CRT Curvature": "CRT 曲面畸变",
  "Scanlines": "扫描线",
  "Channel Separation": "RGB 通道分离",
  "Chroma Softening": "色度柔化",
  "Mono Screen": "单色屏幕",
  "Art": "艺术风格",
  "Print": "印刷风格",
  "Halftone": "半调网点",
  "Ordered Dither": "有序抖动",
  "Two-Ink Print": "双色印刷",
  "Ink & Paper": "纸墨质感",
  "Warm Print": "暖调印刷",
  "Crosshatch": "交叉排线",
  "Engraving": "版画雕刻",
  "Kuwahara Paint": "桑原油画滤镜",
  "Custom palette": "自定义调色板",
  "Use default palette": "使用默认调色板",
  "Use Source Color": "使用原图色彩",
  "Click the graph or press Enter to add a point": "点击曲线图或按回车添加控制点",

  // ==================== 7. 音频混音与音效处理 ====================
  "Audio mixing": "音频混音",
  "Audio FX": "音频效果",
  "Audio Gain for clips with sound": "有声片段音频增益",
  "Master": "主轨道",
  "Volume": "音量",
  "Volume back up": "恢复音量",
  "Gain": "增益",
  "Set Gain to": "设置增益为",
  "Adjust Gain by": "调整增益",
  "Muted": "已静音",
  "Edit muted": "编辑静音状态",
  "Has audio": "包含音频",
  "Has audio track": "包含音轨",
  "Edit has audio": "编辑音频开关",
  "Detach audio": "分离音频",
  "Merge audio back into video": "将音频合并回视频",
  "Waveform": "波形",
  "waveform unavailable": "波形不可用",
  "Match loudness": "匹配响度",
  "Even Out Loudness": "均衡响度",
  "Even Out Levels": "均衡电平",
  "Normalize All Peaks to": "将所有峰值标准化至",
  "Normalize Max Peak to": "将最大峰值标准化至",
  "Peak Ceiling": "峰值上限",
  "True-Peak Ceiling": "真峰值上限",
  "True-peak limiter": "真峰值限制器",
  "Target ceiling": "目标上限",
  "Peak targets must be 0 dB or lower.": "峰值目标必须小于或等于 0 dB。",
  "Voice": "人声",
  "Voiceover carve": "旁白避让雕刻",
  "Duck under voice": "人声闪避（压低背景音）",
  "Tone": "音色",
  "Tone (EQ)": "均衡器（EQ）",
  "Peaking EQ": "峰值均衡",
  "High Shelf": "高频搁架",
  "Low Shelf": "低频搁架",
  "Bass": "低频",
  "Compressor": "压缩器",
  "Limiter": "限制器",
  "Noise Gate": "噪声门",
  "Silence the Gaps": "静音空白间隙",
  "Add Clarity": "增强清晰度",
  "Add Air": "增加空气感",
  "Add Weight": "增加厚重感",
  "Remove Rumble": "去除低频轰鸣",
  "Cut Rumble": "切除低频轰鸣",
  "Reduce Mud": "减少浑浊感",
  "Reduce Boxiness": "减少箱体闷感",
  "Soften Harshness": "柔化刺耳高频",
  "Tame Boominess": "抑制低频嗡鸣",
  "Strip the Bass": "切除低音",
  "Strip the Treble": "切除高音",
  "Evenness": "平稳度",
  "Threshold": "阈值",
  "Ratio": "压缩比",
  "Attack": "启动时间",
  "Release": "释放时间",
  "Knee": "拐点柔和度",
  "Makeup": "补偿增益",
  "Ceiling": "上限",
  "Lookahead": "前瞻时间",
  "Mix": "干湿比",
  "Dry": "干声",
  "Wet": "湿声",
  "Blend with the original": "与原声混合比例",
  "Echo": "回声",
  "Slap Echo": "短拍回声",
  "Chorus": "合唱效果",
  "Phaser": "移相器",
  "Bitcrush": "降比特失真",
  "Bit depth": "位深",
  "Overdrive": "过载失真",
  "Pitch shift": "变调",
  "Semitones": "半音",
  "Rate": "速率",
  "Depth": "深度",
  "Decay": "衰减",
  "Spread": "声场宽度",
  "Mono": "单声道",
  "Broadcast": "广播质感",
  "Telephone": "电话音",
  "Megaphone": "扩音器",
  "AM Radio": "调幅收音机",
  "Hall": "大厅混响",
  "Natural Room": "自然房间",
  "Tight Room": "紧凑房间",
  "Tape Warmth": "磁带温暖感",
  "Tape Rolloff": "磁带高频滚降",
  "Wow & Flutter": "磁带抖晃",
  "Subtle": "轻微",
  "Gentle": "柔和",
  "Strong": "强烈",
  "Clean": "干净",
  "Bright": "明亮",
  "Warm": "温暖",
  "Boxy": "闷声",
  "Muffle": "闷音",
  "Input": "输入",
  "Output": "输出",
  "Level": "电平",
  "Level after": "处理后电平",
  "Listen to": "监听对象",
  "How much": "强度",
  "How loud": "响度",
  "How strong": "强弱",
  "How wide": "宽度",
  "How hard": "力度",
  "How gradual": "过渡平滑度",
  "How fast it grabs": "起效速度",
  "How fast it catches": "触发速度",
  "How fast it recovers": "恢复速度",
  "How fast it lets go": "释放速度",
  "How fast it opens": "开启速度",
  "How fast it closes": "关闭速度",
  "How fast it sweeps": "扫频速度",
  "How fast it wobbles": "抖动速度",
  "How much wobble": "抖动幅度",
  "How much original": "原声比例",
  "How much room": "空间感大小",
  "How big the space is": "空间大小",
  "How soft the walls are": "墙面吸音柔和度",
  "How many repeats": "重复次数",
  "Gap between repeats": "重复间隔",
  "How many steps": "步数",
  "How much drive": "过载激励量",
  "How resonant": "共振强度",
  "How rough": "粗糙度",
  "How far": "幅度",
  "How far ahead it looks": "前瞻时长",
  "How far to duck the gaps": "间隙压低幅度",
  "Quieter than this is a gap": "低于此音量视为空白间隙",
  "Starts working at": "起效阈值",
  "Cut above": "切除高频（以上）",
  "Cut below": "切除低频（以下）",
  "Higher or Lower": "升高或降低",

  // ==================== 8. 导出、渲染、分享与 AI 协作 ====================
  "Format": "格式",
  "Quality": "画质",
  "High Quality": "高质量",
  "Resolution": "分辨率",
  "Frame rate": "帧率",
  "Export encoding": "导出编码",
  "Use GPU encoding": "使用 GPU 硬件加速编码",
  "Export matches preview": "导出与预览一致",
  "No renders yet": "暂无渲染记录",
  "Delete render file": "删除渲染文件",
  "Hide finished": "隐藏已完成",
  "Hide finished renders from this list (files stay on disk)": "从列表中隐藏已完成的渲染（磁盘文件保留）",
  "Copy render command": "复制渲染命令",
  "Re-rendering everything": "正在重新渲染全部内容",
  "Share project": "分享项目",
  "Share the latest saved project.": "分享最近保存的项目。",
  "Create share link": "创建分享链接",
  "Manage sharing": "管理分享权限",
  "Open shared page": "打开分享页面",
  "Anyone with the link": "任何持有链接的人",
  "Anyone in this workspace": "此工作区内的任何人",
  "Only invited people": "仅受邀人员",
  "Only you": "仅自己",
  "Sync project files": "同步项目文件",
  "Project files synced. A matching video will include these files.": "项目文件已同步，匹配的视频将包含这些文件。",
  "Could not check synced project files. You can still share the video.": "无法检查已同步的项目文件，但仍可分享视频。",
  "Ask agent": "询问 AI 助手",
  "Describe a change to the agent": "向 AI 助手描述你想做的修改",
  "Copy prompt": "复制提示词",
  "Copy to Agent": "复制给 AI 助手",
  "Copy prompt to AI agent": "复制提示词给 AI 助手",
  "Copy description for agent prompts": "复制描述用于 AI 提示词",
  "Generate a prompt to paste into your AI agent": "生成可粘贴到 AI 助手的提示词",
  "Edit the prompt below, then copy and paste into your AI agent": "编辑下方提示词，然后复制粘贴给你的 AI 助手",
  "Context included in prompt": "提示词中包含的上下文",
  "Open in desktop app": "在桌面端应用中打开",
  "Get the free HyperFrames desktop app": "获取免费 HyperFrames 桌面端应用",
  "Download free for Mac": "免费下载 Mac 版",
  "Download free for Windows": "免费下载 Windows 版",
  "Download free for Linux": "免费下载 Linux 版",
  "Free. Opens hyperframes.studio in a new tab.": "免费使用，将在新标签页打开 hyperframes.studio。",
  "Open HyperFrames and drop this folder in:": "打开 HyperFrames 并将此文件夹拖入：",
  "Checks and warnings": "检查与警告",
  "No errors or warnings found. Your composition looks good!": "未发现错误或警告，你的合成状态良好！",
  "Console errors in preview": "预览控制台存在错误",
  "Preview failed to load": "预览加载失败",
  "Retry preview": "重试预览",
  "Capture": "捕获",
  "Drop media here or describe your video to start": "拖放媒体到此处，或描述你的视频开始创作",
  "Preview unavailable": "预览不可用",
  "Preparing preview assets": "正在准备预览资源",
  "Binary file: preview not available": "二进制文件：无法预览",
  "Couldn't load this file. It may be missing or corrupt": "无法加载此文件，可能已丢失或损坏",
  "Couldn't load the global asset cache.": "无法加载全局资源缓存。",
  "Changes not saved": "更改尚未保存",
  "Edited in Studio": "已在工作室中编辑",
  "Unsaved Studio version": "未保存的工作室版本",
  "Discard Studio edits and reload file": "放弃工作室更改并重新加载文件",
  "Overwrite file with Studio version": "用工作室版本覆盖磁盘文件",
  "Overwrite file with recovered Studio draft": "用恢复的工作室草稿覆盖磁盘文件",
  "Copy or download this draft before choosing to discard it.": "在丢弃此草稿前，请先复制或下载备份。",
  "Copy failed. Check clipboard permissions and try again.": "复制失败，请检查剪贴板权限后重试。",
  "Something went wrong": "出现了一些问题",
  "Shortcuts and tools": "快捷键与工具",
  "Parameters": "参数",
  "This block has no editable parameters.": "此动效块没有可编辑参数。",
  "Block params can't be edited here: no project file access.": "无法在此编辑动效块参数：缺少项目文件访问权限。",
  "Computed value. Edit it in the Code tab.": "计算属性，请在「代码」标签页中编辑。",
  "Declare": "声明",
  "Declare as a string variable": "声明为字符串变量",
  "Make this a variable": "设为变量",
  "Edit declaration": "编辑声明",
  "Remove declaration": "移除声明",
  "Remove and fall back to default": "移除并恢复默认值",
  "Set default": "设为默认值",
  "Persist this value as the declared default": "将此值保存为声明默认值",
  "No script reads this variable": "暂无脚本读取此变量",
  "Read by scripts, not declared": "被脚本读取但未声明",
  "Effective values (defaults merged with preview overrides)": "当前生效值（默认值与预览覆盖值合并结果）",
  "This timeline uses a computed key the editor can't resolve statically.": "此时间轴使用了动态计算键值，编辑器无法静态解析。",
  "Select branch": "选择分支",
  "Target branch": "目标分支",
  "New branch name...": "新分支名称...",
  "No branches yet": "暂无分支",
  "Comment": "批注",
  "Comment on any frame": "在任意帧添加批注",
  "Draw": "涂鸦标注",
  "Draw on any frame": "在任意帧手绘标注",
  "Add as inspiration": "添加为灵感参考",
  "Remix a reference video": "二创参考视频",
  "Record footage": "录制素材",
  "Make images or graphics": "生成图片或图形",
  "Reconnect a moved or upgraded project": "重新连接移动或升级后的项目",
  "Other install options": "其他安装方式",
  "Rate this export from 0 to 10": "为本次导出效果打分（0–10）",
  "Not likely": "不太可能",
  "Extremely likely": "非常可能",
  "What were you exporting?": "你刚才在导出什么内容？",
  "What should change?": "你希望做出什么修改？",
  "Lost my edits": "丢失了我的编辑",
  "Crashed or froze": "崩溃或卡死",
  "Too slow": "太慢了",
  "Output looked wrong": "导出画面有误",
  "Fix the exported file": "修复导出文件",

  // ==================== 9. 颜色名与方向 ====================
  "Red": "红色",
  "Orange": "橙色",
  "Yellow": "黄色",
  "Green": "绿色",
  "Cyan": "青色",
  "Blue": "蓝色",
  "Purple": "紫色",
  "Pink": "粉色",
  "Gray": "灰色",
  "Grey": "灰色",
  "left": "左对齐",
  "center": "居中",
  "right": "右对齐",
  "justify": "两端对齐",
  "uppercase": "全大写",
  "lowercase": "全小写",
  "capitalize": "首字母大写",
  "italic": "斜体",
  "upright": "正体"
};

/**
 * 动态句式正则替换规则（处理带数字、名称、状态的动态 UI 文案）
 */
const REGEX_RULES = [
  [/^(\d+)\s+error\(s\),\s+(\d+)\s+warning\(s\)$/i, "$1 个错误，$2 个警告"],
  [/^(\d+)\s+errors?,\s+(\d+)\s+warnings?$/i, "$1 个错误，$2 个警告"],
  [/^(\d+)\s+errors?$/i, "$1 个错误"],
  [/^(\d+)\s+warnings?$/i, "$1 个警告"],
  [/^(\d+)\s+issues?$/i, "$1 个问题"],
  [/^(\d+)\s+clips?\s+selected$/i, "已选中 $1 个片段"],
  [/^(\d+)\s+elements?\s+selected$/i, "已选中 $1 个元素"],
  [/^(\d+)\s+layers?\s+selected$/i, "已选中 $1 个图层"],
  [/^(\d+)\s+keyframes?\s+selected$/i, "已选中 $1 个关键帧"],
  [/^(\d+)\s+items?$/i, "$1 项"],
  [/^(\d+)\s+layers?$/i, "$1 个图层"],
  [/^(\d+)\s+tracks?$/i, "$1 条轨道"],
  [/^(\d+)\s+clips?$/i, "$1 个片段"],
  [/^(\d+)\s+scenes?$/i, "$1 个场景"],
  [/^(\d+)\s+frames?$/i, "$1 帧"],
  [/^Track\s+(\d+)$/i, "轨道 $1"],
  [/^Scene\s+(\d+)$/i, "场景 $1"],
  [/^Slide\s+(\d+)$/i, "幻灯片 $1"],
  [/^Frame\s+(\d+)$/i, "第 $1 帧"],
  [/^Exporting\s+(\d+)%$/i, "正在导出 $1%"],
  [/^Rendering\s+(\d+)%$/i, "正在渲染 $1%"],
  [/^Loading\s+(.+)\.\.\.$/i, "正在加载 $1..."],
  [/^Search\s+(.+)\.\.\.$/i, "搜索 $1..."]
];


/**
 * HyperFrames Studio 官方组件库（Catalog）全量 452 个组件标题简体中文词典
 * 独立文件维护，方便随官方组件库上新持续增量补充。
 */
const CATALOG_DICT = {
  // 缩略图占位分类标签
  "CAPTIONS": "字幕",
  "CODE": "代码",
  "TRANSITIONS": "转场",
  "EFFECTS": "效果",
  "TEXT EFFECTS": "文字特效",
  "SOCIAL": "社交",
  "SCENES": "场景",
  "DATA": "数据",
  "OVERLAYS": "叠层",
  "BACKGROUNDS": "背景",

  // 1 - 104
  "AI Answer Rank": "AI 回答品牌排名",
  "AI Chat Reveal": "AI 对话流式展示",
  "App Showcase": "应用三屏 3D 展示",
  "Apple Money Count": "苹果风金额滚计",
  "Aurora": "极光流动背景",
  "Avatar Match Cut": "人物头像匹配剪辑",
  "Bar Chart Race": "动态排名柱状图",
  "Beat Freeze Cut": "卡点定格硬切",
  "Blob": "液态柔光色块",
  "Blue Sweater Intro Video": "创作者暖调开场片头",
  "Camcorder HUD": "手持摄像机 REC 叠层",
  "Dolly Zoom (Vertigo Shot)": "希区柯克推拉变焦",
  "Canopy Part Title": "树叶拂开标题揭示",
  "Circle Carousel 1": "环形轮播 1",
  "Circle Carousel 2": "环形轮播 2",
  "Circle Carousel 3": "环形轮播 3",
  "Circle Carousel 4": "环形轮播 4",
  "Circle Carousel 5": "环形轮播 5",
  "Orbit Carousel 1": "3D 球面轨道轮播 1",
  "Orbit Carousel 2": "3D 球面轨道轮播 2",
  "Orbit Carousel 3": "3D 球面轨道轮播 3",
  "Orbit Carousel 4": "3D 球面轨道轮播 4",
  "Orbit Carousel 5": "3D 球面轨道轮播 5",
  "Path Carousel 1": "路径曲线轮播 1",
  "Path Carousel 2": "路径曲线轮播 2",
  "Path Carousel 3": "路径曲线轮播 3",
  "Path Carousel 4": "路径曲线轮播 4",
  "Path Carousel 5": "路径曲线轮播 5",
  "Text + Circle Carousel 1": "大字+环形轮播 1",
  "Text + Circle Carousel 2": "大字+环形轮播 2",
  "Text + Circle Carousel 3": "大字+环形轮播 3",
  "Text + Circle Carousel 4": "大字+环形轮播 4",
  "Text + Circle Carousel 5": "大字+环形轮播 5",
  "Vision Carousel 1": "空间视觉环形轮播 1",
  "Vision Carousel 2": "空间视觉环形轮播 2",
  "Vision Carousel 3": "空间视觉环形轮播 3",
  "Vision Carousel 4": "空间视觉环形轮播 4",
  "Vision Carousel 5": "空间视觉环形轮播 5",
  "ChatGPT Exchange": "ChatGPT 竖屏对话演示",
  "Chromatic Radial Split": "色差径向分裂转场",
  "Chrome Orb": "镜面液态铬金属球",
  "Cinemagraph": "局部微动静帧照片",
  "Cinematic Zoom": "电影感径向缩放转场",
  "Claude Exchange": "Claude 推理对话演示",
  "Code 3D Extrude": "3D 立体代码浮雕旋转",
  "Code Diff": "代码红删绿增 Diff 对比",
  "Code Highlight Sweep": "代码单行扫光高亮",
  "Code Morph": "代码平滑变形重构",
  "Code Particle Assemble": "代码粒子汇聚成形",
  "Code Scroll To Line": "代码平滑滚动定位",
  "Code Shader Dissolve": "代码着色器溶解",
  "Code Slice Hero": "代码切片主视觉",
  "Code Snippet - Apple Terminal Pro": "代码窗口·苹果终端 Pro",
  "Code Snippet - Dark 2026": "代码窗口·深色 2026",
  "Code Snippet - Dark Modern": "代码窗口·现代暗色",
  "Code Typing": "代码逐字打字机",
  "Color Wheel": "动态色轮背景",
  "Converge to Mark": "元素汇聚成标志",
  "Cosmic Orb": "宇宙能量光球",
  "Cross Warp Morph": "交叉扭曲变形转场",
  "Cuboid Carousel": "立方体旋转轮播",
  "Data Chart": "动态数据图表",
  "Domain Warp Dissolve": "流体域扭曲溶解转场",
  "Editorial Flash Overlay": "杂志风闪光叠层",
  "Exploded Stack": "3D 分层爆炸展开",
  "Extruded Logo": "3D 立体挤出 Logo",
  "Falling Lines": "下落线条雨背景",
  "Flash Through White": "闪白过渡转场",
  "Flowchart": "横向动态流程图",
  "Flowchart Vertical": "纵向动态流程图",
  "Flowing Gradient": "流动渐变背景",
  "Fractal Noise": "分形噪点纹理",
  "Freeze-Frame Dressing": "定格画面涂鸦装饰",
  "Frost": "冰霜磨砂纹理",
  "Frost Sequence Camera Orbit": "冰霜序列镜头环绕",
  "Gabor Noise": "Gabor 波纹噪点",
  "Gallery Tunnel": "画廊 3D 纵深隧道",
  "Glass Hero": "玻璃拟态主视觉",
  "Glass Shard Title": "玻璃碎片标题",
  "Glitch": "故障风特效",
  "Godrays": "耶稣光体积光束",
  "Goo": "黏液融合效果",
  "Gooey Split": "黏液圆点分裂变形",
  "Gravitational Lens": "引力透镜扭曲",
  "Halftone Field": "半调网点场背景",
  "Heatmap": "热力图波动",
  "HeyGen Avatar Promo Card": "数字人推广卡片",
  "Hologram": "全息投影效果",
  "Holographic": "全息虹彩材质",
  "Sketched Frame": "手绘涂鸦边框",
  "Text Along a Path": "沿手绘路径排字",
  "Hand-Drawn Flowchart": "手绘流程图",
  "Scribble Transition": "手绘涂鸦遮罩转场",
  "Speech Bubble": "手绘对话气泡",
  "Handwritten Title": "手写风格标题",
  "Handwritten Write-On Title": "手写逐笔书写出字",
  "Instagram Follow": "Instagram 关注弹窗",
  "iOS 26 Liquid Glass Home Screen": "iOS 液态玻璃主屏幕",
  "Lens Flare": "电影镜头光晕",
  "Light Edge": "边缘扫光效果",
  "Light Leak": "胶片漏光效果",
  "Liquid Glass Notification": "液态玻璃通知卡片",
  "Liquid Glass Widgets": "液态玻璃桌面小组件",
  "Liquid Metal": "液态金属流动",

  // 105 - 213
  "Logo Outro": "Logo 片尾定版",
  "Lottie Character Walk": "Lottie 角色行走动画",
  "Lower Third — BILD Style": "下三分之一条·新闻头条风",
  "Lower Third — Accent Underline": "下三分之一条·强调下划线",
  "Lower Third — Bold Block": "下三分之一条·高能粗色块",
  "Lower Third — Clean Bar": "下三分之一条·极简白条",
  "Lower Third — Color Block": "下三分之一条·亮色滑块",
  "Lower Third — Dark Card": "下三分之一条·炭黑卡片",
  "Lower Third — Kicker Name": "下三分之一条·眉标姓名条",
  "Lower Third — Mask Reveal": "下三分之一条·遮罩扫出",
  "Neon Border": "霓虹流光边框",
  "Lower Third — Side Rule": "下三分之一条·侧边竖线",
  "Lower Third — Soft Pill": "下三分之一条·柔光胶囊",
  "Lower Third — Stack Bars": "下三分之一条·双色堆叠条",
  "macOS Notification": "macOS 系统通知横幅",
  "macOS Tahoe Liquid Glass Desktop": "macOS 液态玻璃桌面",
  "Marble": "大理石流体纹理",
  "Mark to Wordmark": "图标展开为字标",
  "Mesh Gradient": "弥散网格渐变",
  "Message Thread Reveal": "消息对话串依次展开",
  "Minimal Gradient Background": "极简渐变背景",
  "Word-Sweep Highlight": "逐词扫光高亮",
  "Text Clone Wall Transition": "文字克隆墙转场",
  "Minimal Line Graph": "极简折线图",
  "Rounded Media Grid": "圆角多图网格",
  "Count-Up Stat Card": "数字滚计统计卡",
  "Specs Checklist": "参数规格清单",
  "Nebula": "宇宙星云背景",
  "News Ticker": "滚动新闻字幕条",
  "North Korea Locked Down": "地图区域封锁示意",
  "Notes Reveal": "备忘录笔记逐条展开",
  "Notification Cascade": "通知消息瀑布流堆叠",
  "NYC Paris Flight": "纽约-巴黎航线地图",
  "Obsidian": "黑曜石暗光纹理",
  "Orbit Card": "环绕轨道卡片",
  "Organic Light Leak Overlay": "自然胶片漏光叠层",
  "Oscilloscope Trace": "示波器波形轨迹",
  "Plasma": "等离子体流体",
  "Plastic": "光泽塑料材质",
  "Prism": "棱镜色散光效",
  "Product Turntable": "产品 360° 旋转展示台",
  "Rack Focus": "焦点切换虚实过渡",
  "Reddit Post Card": "Reddit 帖子卡片",
  "Ridged Burn": "灼烧边缘转场",
  "Ripple Waves": "水波涟漪扩散",
  "Ripples": "水波纹背景",
  "SDF Iris": "光圈缩放转场",
  "Share-Sheet Carousel": "分享面板卡片轮播",
  "Sine Wave": "正弦波动态背景",
  "Slack Notification Ad": "Slack 通知刷屏广告",
  "Snow": "飘雪粒子背景",
  "Spain Map": "西班牙地图动画",
  "Spiral": "螺旋漩涡纹理",
  "Spiral Galaxy": "螺旋星系背景",
  "Split-Flap Board": "机场翻牌器文字板",
  "Spotify Now Playing": "Spotify 正在播放卡片",
  "Starfield": "星空穿梭背景",
  "Strands": "光丝流动纹理",
  "Stripes": "动态条纹背景",
  "Sun Burst": "放射光芒背景",
  "Swirl": "旋涡扭曲",
  "Swirl Vortex": "漩涡旋转背景",
  "Thermal Distortion": "热浪空气扭曲",
  "Thin Film": "薄膜干涉虹彩",
  "Thread Message Stack": "聊天消息堆叠展示",
  "TikTok Follow": "TikTok 关注卡片",
  "3D Transitions": "3D 空间转场合集",
  "Blur Transitions": "模糊转场合集",
  "Cover Transitions": "覆盖推入转场合集",
  "Destruction Transitions": "破碎瓦解转场合集",
  "Dissolve Transitions": "溶解过渡转场合集",
  "Distortion Transitions": "扭曲变形转场合集",
  "Grid Transitions": "网格切片转场合集",
  "Light Transitions": "光效闪白转场合集",
  "Mechanical Transitions": "机械快门转场合集",
  "Other Transitions": "其他创意转场合集",
  "Push Transitions": "推动切换转场合集",
  "Radial Transitions": "径向扫掠转场合集",
  "Scale Transitions": "缩放穿梭转场合集",
  "3D UI Reveal": "3D 界面立体揭示",
  "US Map": "美国地图动画",
  "US Bubble Map": "美国气泡数据地图",
  "US Flow Map": "美国流向航线地图",
  "US Hex Grid Map": "美国六边形网格地图",
  "Anamorphic Streak Flare": "电影宽银幕拉丝眩光",
  "iPhone & MacBook 3D Showcase": "iPhone 与 MacBook 3D 展示",
  "Liquid Background": "流体动态背景",
  "Liquid Glass": "液态玻璃材质",
  "Magnetic": "磁力吸附效果",
  "Portal": "传送门光环特效",
  "Shatter": "画面碎裂特效",
  "VFX Text Cursor": "特效文字光标",
  "Voronoi": "泰森多边形晶格",
  "VPN YouTube Spot": "VPN 视频插播广告模板",
  "Water": "水面波光纹理",
  "Waveform": "音频波形动画",
  "Week in Merges": "代码合并周报展示",
  "Weight Wave": "字重波浪起伏文字",
  "Whip Pan": "甩镜横摇转场",
  "Wireframe Portal Title": "线框传送门标题",
  "World Map": "世界地图动画",
  "Worley Noise": "细胞噪点纹理",
  "X Post Card": "X（推特）帖子卡片",
  "Comment Cards": "社媒评论弹幕卡片",
  "Scanline Board Background": "扫描线展板背景",
  "Logo Intro Sequence": "Logo 开场片头序列",
  "YouTube Lower Third": "YouTube 订阅信息条",
  "Chromatic Fringe Title": "色散边缘标题",
  "Vertical Media Filler": "竖屏画面模糊补边",

  // 214 - 348
  "Agent Cursor": "AI 智能体演示光标",
  "Animated Bar Chart": "动态柱状图卡片",
  "Arc Motion Path": "弧线运动路径",
  "ASCII Render Pass": "ASCII 字符画滤镜",
  "ASCII Trail Reveal": "ASCII 字符拖尾显现",
  "Aurora Drift": "极光慢漂背景",
  "Avatar Cloud": "头像云群像动画",
  "Avatar Group Hover": "头像组悬停展开",
  "Badge Pop": "徽章弹性弹出",
  "Beat Accent": "节拍重音强调",
  "Beat Pulse Background": "节拍律动背景",
  "Beat Timeline": "节拍对齐时间轴骨架",
  "Before After Wipe": "前后对比擦除",
  "Blur In": "模糊淡入清晰",
  "Blur Out Up": "上滑模糊退场",
  "Bottom Up Letters": "逐字自底向上升起",
  "Browser Device Stage": "浏览器窗口展示台",
  "Camera Rig Depth Stack": "多景深镜头堆叠",
  "Camera Scan Gate": "扫描门框镜头特效",
  "Camera Shake": "镜头震动抖动",
  "Blend Difference": "差值混合字幕",
  "Camera Follow Captions": "镜头跟随动态字幕",
  "Clip Wipe": "裁切擦除字幕",
  "Editorial Emphasis": "杂志强调字幕",
  "Emoji Pop": "表情符号弹出字幕",
  "Glitch RGB": "RGB 故障字幕",
  "Gradient Fill": "渐变填充字幕",
  "Highlight": "高亮底色字幕",
  "Kinetic Slam": "重磅砸入动态字幕",
  "Matrix Decode": "黑客帝国解码文字",
  "Neon Accent": "霓虹点缀字幕",
  "Neon Glow": "霓虹发光字幕",
  "Parallax Layers": "视差分层效果",
  "Particle Burst": "粒子爆发特效",
  "Pill Karaoke": "胶囊卡拉 OK 字幕",
  "Texture": "质感纹理字幕",
  "Weight Shift": "字重渐变强调字幕",
  "Card Resize": "卡片平滑缩放变形",
  "Caret Swap": "光标闪烁切词",
  "Char Slam Explode": "字符砸落炸开",
  "Chart Story": "叙事型数据图表",
  "Chat Message": "单条聊天气泡",
  "Chat Thread": "多轮聊天记录流",
  "Chromatic Aberration Wipe": "色差擦除转场",
  "Code Terminal Run": "终端命令执行动画",
  "Colorama Wipe": "炫彩色带擦除转场",
  "Comparison Split": "双屏分割对比",
  "Confetti": "彩纸礼花庆祝",
  "Conic Progress Ring": "圆锥环形进度条",
  "Constellation Hub": "星群连线节点网络",
  "Count Up": "数字平滑递增",
  "CTA Close": "片尾行动号召定版",
  "CTA Lockup": "行动号召组合锁版",
  "Annotate Cursor": "批注画笔光标",
  "Context Menu Cursor": "右键菜单操作光标",
  "Drag and Drop Cursor": "拖拽操作光标",
  "Cursor Glyph Trail": "光标字符拖尾",
  "Marquee Select Cursor": "框选操作光标",
  "Text Select Cursor": "文字选中光标",
  "Zoom Follow Cursor": "放大镜跟随光标",
  "Curtain Reveal": "幕布拉开揭示",
  "Cut the Curve": "曲线切割过渡",
  "Dart Cursor": "飞镖箭头光标",
  "Decline Chart": "下降趋势折线图",
  "Device Frame Stage": "设备样机展示台",
  "Directional Wipe": "方向擦除转场",
  "Drift Hold": "微漂悬停运镜",
  "Dynamic Grid": "动态网格布局",
  "Echo Smear": "残影拖尾效果",
  "Echo Trail": "多重回声残影",
  "Extended Keyframe": "扩展关键帧运动",
  "Facet Morph": "多面体切面变形",
  "Fade Through": "淡黑/淡白过渡",
  "Filmed Screen": "实拍屏幕摩尔纹质感",
  "Focus Blur Resolve": "失焦渐清聚焦",
  "Focus Rack": "前后景拉焦",
  "Focus Swap": "双主体焦点互换",
  "Gesture Tap": "手指点击波纹手势",
  "Gloss Sweep": "表面高光扫过",
  "Grade Split Reveal": "调色前后分屏对比",
  "Grain Field": "胶片噪点场",
  "Grain Overlay": "胶片颗粒叠层",
  "Grid Card Assemble": "网格卡片汇聚拼装",
  "Grid Pixelate Wipe": "网格像素化擦除",
  "Halftone Dissolve": "半调网点溶解",
  "Headline Slam": "重磅标题砸入震动",
  "Hand-Drawn Arrow": "手绘弯曲箭头",
  "Hand-Drawn Boil": "手绘线条抖动质感",
  "Hand-Drawn Box Label": "手绘方框标签",
  "Scribble Callout Circle": "手绘涂鸦圈注",
  "Squiggle Marks": "手绘波浪标记",
  "Icon Morph Beat": "图标随节拍变形",
  "Icon Swap": "图标平滑切换",
  "Ink Bleed Reveal": "墨水晕染显现",
  "Inline Highlight": "行内荧光笔划重点",
  "Input Feedback": "输入框交互反馈",
  "Iris Reveal": "圆形虹膜展开",
  "Keyframe Scrub Stack": "关键帧堆叠展示",
  "Kinetic Center Build": "动态居中推词排版",
  "Kinetic Type Swap": "固定句式滚词替换",
  "Light Sweep Pass": "扫光通道效果",
  "Line-by-Line Slide": "逐行滑入文字",
  "Line Swap": "单行文字替换",
  "Locked Nucleus Orbit": "核心环绕轨道",
  "Logo Brand Close": "品牌 Logo 收尾",
  "Logo Sting": "品牌短促音效片花",
  "Logo Wall": "合作品牌 Logo 墙",
  "Magnetic Cursor": "磁吸交互光标",
  "Marker Checklist Card": "马克笔纸质清单卡",
  "Marker Highlight": "马克笔荧光涂亮",
  "Mascot Rig": "吉祥物骨骼动画",
  "Match Cut": "动作/构图匹配剪辑",
  "Menu Morph": "菜单展开变形",
  "Mesh Gradient Background": "弥散网格渐变背景",
  "Micro Transitions": "微交互轻转场",
  "Background Emphasis Type": "背景大字强调排版",
  "Hairline Arc Gauge": "极细圆弧仪表盘",
  "Modal Morph": "弹窗平滑变形展开",
  "Morph Swap": "形状平滑变形替换",
  "Morph Text": "文字液态变形切换",
  "Motion Blur": "动态运动模糊",
  "Multi Device Splay": "多设备扇形展开",
  "Multiplayer Cursors": "多人协作实时光标",
  "Native Notification Pop": "原生系统通知弹出",
  "Notes Typing": "备忘录打字记录",
  "Notification Pileup": "通知消息堆叠轰炸",
  "Notification Stack": "通知卡片层叠展开",
  "Number Pop In": "大数字弹性弹出",
  "Number Wheel": "滚轮翻动数字",
  "Offset Path Traveler": "沿轨迹移动元素",
  "Onboarding Stepper Flow": "新手引导步骤流",
  "Ordered Dither Pass": "有序抖动像素滤镜",
  "Outline Draw": "轮廓描边绘制",
  "Oversized Cursor": "超大趣味演示光标",

  // 349 - 452
  "Overwhelm Surround": "信息过载环绕压迫",
  "Page Slide": "整页滑动切换",
  "Pan Stations": "多站点横移巡览",
  "Panel Reveal": "面板滑出揭示",
  "Paper Collage Reveal": "纸张拼贴逐层展开",
  "Parallax Device Dive": "设备视差纵深潜入",
  "Parallax Unzoom": "视差拉远展开",
  "Parallax Zoom": "视差推进放大",
  "Particle Image Reveal": "图片粒子汇聚显现",
  "Particle Text Dissolve": "文字粒子消散",
  "Pendulum Swing": "钟摆摇曳入场",
  "Per-Word Crossfade": "逐词交叉淡入淡出",
  "Per Word Rise": "逐词上浮显现",
  "Perspective Marquee": "3D 透视跑马灯",
  "Physical Exit": "物理重力退场",
  "Press Ripple": "按压水波纹反馈",
  "Pull Back Reveal": "拉镜揭示全景",
  "Pull to Refresh": "下拉刷新交互动画",
  "Push In": "推镜拉近强调",
  "Radial Surround": "环形放射环绕",
  "RGB Glitch Text": "RGB 错位故障文字",
  "Rubber Band Bumper": "橡皮筋回弹过场",
  "Scan Band": "光带扫描高亮",
  "Scramble Reveal": "乱码字符解密显现",
  "Screen Flow Carousel": "屏幕流卡片轮播",
  "Scroll Camera Story": "长图滚动运镜叙事",
  "Scroll Feed": "信息流自动滚动",
  "Segmentation Flood": "画面分割色块漫延",
  "Separator": "动态分割线",
  "Settings Toggle Flow": "设置开关切换流程",
  "Shared Axis Y": "Y 轴共享轴转场",
  "Shared Axis Z": "Z 轴纵深共享转场",
  "Sheet Spring-Up": "底部抽屉弹起",
  "Shimmer Sweep": "微光骨架扫过",
  "Shutter Slam": "快门重击切换",
  "Signup Flow": "注册表单流程演示",
  "Skeleton Reveal": "骨架屏加载显现",
  "Slit Scan Reveal": "狭缝扫描变形显现",
  "Slot Machine Roll": "老虎机滚轮出字",
  "Social Proof Card": "用户口碑信任卡片",
  "Soft Blob Touch": "柔光触点涟漪",
  "Soft Blur In": "柔和虚化淡入",
  "Split Tilt Cards": "分屏倾斜双卡片",
  "Spotlight Card": "聚光灯追光卡片",
  "Spring Pop": "弹簧过冲弹出",
  "Spring Stack Shuffle": "弹性牌堆洗牌切换",
  "Stagger Cascade": "错峰级联入场",
  "Stagger Lattice": "网格点阵错峰入场",
  "Staggered Fade Up": "错峰淡入上浮",
  "Star Rating Fill": "五星评分逐星点亮",
  "State Chip Rail": "状态标签横向滑轨",
  "Sticky Mock Swap": "吸顶样机内容切换",
  "Stitched Text Draw": "缝线风格文字绘制",
  "Stop Motion Cadence": "定格动画抽帧节奏",
  "Store Badge Lockup": "应用商店下载徽章",
  "Streaming Text": "AI 流式打字输出",
  "Strikethrough Replace": "删除线划掉替换词",
  "Success Check": "成功打勾确认动效",
  "SVG Line Draw Loader": "SVG 线条绘制加载",
  "SVG Mask Reveal": "SVG 图形遮罩显现",
  "SVG Stroke Trace": "SVG 路径描边追踪",
  "Swipe Rail": "滑动卡片导轨",
  "Tabs Slide Indicator": "选项卡滑块切换",
  "Telemetry HUD": "遥测数据仪表叠层",
  "Terminal Simulator": "命令行终端模拟器",
  "Testimonial Card": "客户证言卡片",
  "Testimonial Proof Card": "口碑证言背书卡",
  "Text Match Cut": "文字对齐匹配剪辑",
  "Text Shimmer": "文字流光扫过",
  "Text Stagger": "文字错峰逐个显现",
  "Text State Swap": "文字状态平滑切换",
  "Texture Mask Text": "纹理镂空遮罩文字",
  "Three Orbiting Cards": "三卡环绕公转",
  "Ticker Takeover": "跑马灯满屏接管",
  "Tilt Card": "3D 倾斜悬浮卡片",
  "Titlecard Calm": "克制极简标题卡",
  "Titlecard Lockup": "主副标题组合卡",
  "Toggle Flip": "开关翻转切换",
  "Top-Down Letters": "逐字自顶向下落入",
  "Torn Paper Rip": "手撕纸张边缘转场",
  "Touch Indicator": "触控圆点指示器",
  "Tracing Beam": "追踪光束进度线",
  "Tracking In": "字距收拢聚焦入场",
  "Trust Strip": "信任背书横向条",
  "Type Match Cut": "字体匹配快速剪辑",
  "Typed Prompt": "提示词打字输入",
  "Typewriter": "经典打字机效果",
  "Typing Indicator": "正在输入三点动画",
  "UI Focus Zoom": "界面局部放大聚焦",
  "Variable Axis Type": "可变字体轴动画",
  "Variable Font Flex": "可变字体弹性形变",
  "Vector Editor Rig": "矢量编辑器锚点演示",
  "Velocity Throw Snap": "高速甩出惯性吸附",
  "Vignette": "电影暗角叠层",
  "Vox Annotate": "Vox 杂志风圈注标注",
  "Whip Pan Cut": "快速甩镜切换",
  "Whiteboard Ink": "白板手绘墨迹动画",
  "Wordmark Tiles": "字标方块翻转拼图",
  "X Follow Card": "X（推特）关注卡片",
  "Camera Punch-In": "镜头突然推近强调",
  "Pointer Circle + Countdown": "圆圈指针+倒计时",
  "Feathered Spotlight": "羽化聚光灯高亮",
  "On-Screen Display Effect": "屏幕曲面透视特效",
  "Zoom Through Transition": "穿屏缩放转场"
};


  const MERGED_DICT = Object.assign({}, CATALOG_DICT, EXACT_DICT);

/**
 * HyperFrames Studio 运行时简体中文汉化引擎
 * 特点：
 * 1. 基于 MutationObserver，跨版本免疫 HyperFrames 前端打包 hash 变化
 * 2. 严格跳过视频预览 iframe、代码编辑器与用户输入区，绝不污染视频画布
 * 3. 内置右下角「中 / EN」实时无刷新切换开关，状态持久化到 localStorage
 */
function initHyperFramesZhCN(EXACT_DICT, REGEX_RULES) {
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


  initHyperFramesZhCN(MERGED_DICT, REGEX_RULES);
})();
