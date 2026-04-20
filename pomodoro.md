# 🍅 番茄钟计时器

> 一个简单而美观的番茄工作法计时器，帮助你提高专注力和工作效率。

## 📖 项目简介

番茄工作法是一种时间管理方法，通过将工作时间划分为 25 分钟的专注时段（称为一个"番茄"），并在每个时段后休息 5 分钟，来提高工作效率和专注力。

## ✨ 功能特性

### 🎯 核心功能

- ⏱ **工作模式**：25 分钟专注工作
- ☕ **休息模式**：5 分钟短暂休息
- 🌱 **长休息**：每完成 4 个番茄后，获得 15 分钟的长休息
- ▶️ **开始/暂停**：灵活控制计时器
- ↻ **重置功能**：随时重新开始当前时段

### 📊 统计功能

- 🍅 记录已完成的番茄数量
- 📈 今日番茄数统计
- ⏰ 今日工作时长统计
- 📝 完成记录历史（最近 20 条）

### 💾 数据存储

- 使用 LocalStorage 保存数据
- 自动统计每日数据
- 记录完成历史

## 🎨 界面设计

- **配色方案**：温暖的番茄红橙色渐变背景
- **设计风格**：现代扁平化设计，圆角卡片
- **响应式**：适配各种屏幕尺寸
- **动画效果**：平滑的过渡和弹窗动画

## 🛠 技术实现

### HTML 结构

```html
<!-- 主要容器 -->
<div class="container">
  <!-- 模式切换标签 -->
  <div class="mode-tabs">
    <button class="mode-tab work">🌱 工作模式</button>
    <button class="mode-tab break">☕ 休息模式</button>
  </div>

  <!-- 计时器显示 -->
  <div class="timer-display" id="timerDisplay">25:00</div>

  <!-- 控制按钮 -->
  <div class="controls">
    <button class="btn btn-primary" onclick="toggleTimer()">▶ 开始</button>
    <button class="btn btn-reset" onclick="resetTimer()">↻ 重置</button>
  </div>

  <!-- 统计信息 -->
  <div class="stats">
    <div class="stat-item">
      <span class="stat-label">今日番茄数</span>
      <span class="stat-value" id="todayCount">0</span>
    </div>
  </div>
</div>
```

### CSS 样式

- 使用 CSS 变量管理主题色
- Flexbox 布局
- 渐变背景
- 阴影和圆角效果
- 响应式设计

### JavaScript 逻辑

#### 核心变量

```javascript
const WORK_TIME = 25 * 60 // 工作时间：25分钟
const BREAK_TIME = 5 * 60 // 休息时间：5分钟
const LONG_BREAK_TIME = 15 * 60 // 长休息时间：15分钟
const TOMATOES_FOR_LONG_BREAK = 4 // 长休息前的番茄数

let currentMode = 'work' // 当前模式：work/break
let timeLeft = WORK_TIME // 剩余时间
let isRunning = false // 计时器运行状态
let tomatoesCompleted = 0 // 完成的番茄总数
```

#### 主要函数

| 函数名             | 功能                         |
| ------------------ | ---------------------------- |
| `toggleTimer()`    | 开始/暂停计时器              |
| `resetTimer()`     | 重置计时器                   |
| `switchMode(mode)` | 切换工作/休息模式            |
| `handleTimerEnd()` | 处理计时结束事件             |
| `updateDisplay()`  | 更新界面显示                 |
| `saveStats()`      | 保存统计数据到 LocalStorage  |
| `loadStats()`      | 从 LocalStorage 加载统计数据 |

## 📝 使用方法

1. **开始工作**：点击"开始"按钮，计时器开始倒计时
2. **切换模式**：点击"工作模式"或"休息模式"标签切换
3. **暂停**：再次点击"开始"按钮暂停计时
4. **重置**：点击"重置"按钮恢复初始状态
5. **查看统计**：在页面下方查看今日和总体的番茄统计

## 🎯 番茄工作法规则

1. **一个番茄时间** = 25 分钟工作 + 5 分钟休息
2. **每 4 个番茄** = 长休息 15 分钟
3. **专注工作**：番茄时间内不要被打断
4. **记录总结**：记录完成的番茄数，分析工作效率

## 🔧 自定义配置

如果需要修改时间设置，可以修改以下常量：

```javascript
const WORK_TIME = 25 * 60 // 修改为 30 分钟：30 * 60
const BREAK_TIME = 5 * 60 // 修改为 10 分钟：10 * 60
const LONG_BREAK_TIME = 15 * 60 // 修改为 20 分钟：20 * 60
```

## 📂 项目文件

```
day0/02code/
├── pomodoro.html      # 番茄钟计时器主文件
├── pomodoro.md        # 项目文档（本文件）
└── README.md          # 项目说明
```

## 🎓 学习要点

通过这个项目，你可以学习到：

1. **HTML/CSS**：
   - 表单元素和按钮
   - CSS Flexbox 布局
   - 渐变和阴影效果
   - 响应式设计

2. **JavaScript**：
   - 计时器实现（setInterval）
   - 状态管理
   - LocalStorage 数据存储
   - DOM 操作

3. **用户体验**：
   - 清晰的界面设计
   - 及时的状态反馈
   - 动画效果

## 🚀 未来改进

- [ ] 添加音效提醒
- [ ] 添加自定义时间设置
- [ ] 添加数据导出功能
- [ ] 添加多语言支持
- [ ] 添加周/月统计图表

## 📜 版本历史

- **v1.0.0** (2026-04-20)：初始版本，包含基础功能

## 👤 作者

Vue 学习者

## 📄 许可证

MIT License
