# 光迹描边 · 冷调宝石光（左暗 → 右亮）设计定稿

日期：2026-07-27
定稿依据：三轮可交互小样确认（方向一「光迹描边」+ 配色 v3）

## 目标

给访客"在黑暗中寻找一束亮光"的感受：通体黑暗基调不变，光只出现在
交互处（导航、项目、作品、联系方式等按钮/卡片），不满屏乱飘。

## 硬性规则

1. **默认全局清晰**：不靠"找光"才能阅读任何内容。
2. **所有渐变方向 90deg（从左到右），亮度单调递增**——"暗"指真正的
   低亮度（隐入黑底），不是"深色相"。最亮点永远在最右端，绝不淡出。
3. hover 外发光只出现在右侧（光源在右），左侧只有黑影。
4. 只改确认的交互光效与 accent 配色；布局、文案、板块结构、导航结构、
   hero、ambient 背景、视频、聊天逻辑、桌宠一律不动。

## 色彩 tokens（深端 → 亮端）

| 板块 | 名称 | deep | bright |
|---|---|---|---|
| 项目案例 projects | 冰蓝宝石 Sapphire | `#28497C` | `#8FC2FF` |
| AI 思考 articles | 冰川青 Glacier | `#1E5C58` | `#7FE3DC` |
| 职业履历 experience | 雾紫水晶 Amethyst | `#463A76` | `#C4B5F5` |
| 联系我 contact | 月华玉 Jade | `#2C5C47` | `#A3E3C2` |

旧糖果色（#c9b9ff / #91dcff / #97ffb7 / #ffab89 / #ffd67d）从交互系统
全部退役。brand-mark 与 hero-name 的既有渐变按"不动其他元素"原则保留。

## 交互光效（treasure 系统重写）

- **静止**：卡片边框 = 常驻可见的 90deg 渐变细线（左端近无 → 右端宝石亮色）。
- **hover/focus**：边框整体升档（左 deep → 右 bright→近白）+ 右侧辉光；
  彗星光迹（conic-gradient，尾深头亮）沿轮廓旋转；指针径向光晕跟随光标。
- **关键数字**（hero 指标、项目大数字）：90deg 渐变文字 deep → bright → 近白。
- **板块标题下划线**：transparent → deep → bright → 近白，右端缀一颗亮星。
- 彗星旋转依赖 `@property --lx-trace-angle` 注册；`prefers-reduced-motion`
  下彗星动画停用、边框保持静态渐变。

## 质量守卫

`test/light-trace.test.js`：
- 每对 token 亮度 deep < bright（解析 hex 计算相对亮度）；
- 关键渐变必须 90deg 且 deep 在 bright 之前；
- 旧糖果色在交互系统中出现次数为 0；
- @property 注册、彗星 keyframes、reduced-motion 覆盖存在。
