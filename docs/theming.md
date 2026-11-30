# 主题

全局设计令牌声明在 `src/styles/global.css`。默认深色调色板优先设计；浅色调色板是独立的令牌集，不是深色的反色滤镜。

头部切换按钮把所选主题存入 localStorage（存储键 `foliofield-theme`，首页与子页共用）。一段简短的内联脚本在首次绘制前应用已保存的值，避免可见的主题闪变。

扩展主题时，沿用语义令牌名（`--ink`、`--paper`、`--muted`、`--line`、`--signal`），不要在组件里硬编码色值。

## 墨系子页（当前主体系）

墨系页面（首页 InkHome、子页 InkShell）有自己的一套令牌，声明在各自布局内：`--ink / --paper / --soft / --line / --muted / --cinnabar（朱砂，仅装饰）/ --link（正文链接蓝）`，通过 `:root[data-theme="dark"]` 属性切换。代码块语法高亮（Shiki 双主题）也按该机制跟随。新增子页请优先使用 InkShell，而不是旧 BaseLayout。
