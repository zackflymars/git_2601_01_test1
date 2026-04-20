# 🍅 Vue 学习日常项目

> 一个包含多个经典小游戏的 Vue 学习项目集合，通过实战提升前端开发技能

## 🎮 项目列表

### 💣 扫雷游戏 (minesweeper.html)

经典扫雷游戏，使用原生 JavaScript 实现

**功能特点：**

- 🎯 三种难度等级：简单(9×9, 10雷)、中等(16×16, 40雷)、困难(16×30, 99雷)
- ⏱️ 游戏计时器，实时显示用时
- 🚩 地雷标记功能，支持右键插旗
- 🎉 首次点击不会踩雷，自动避开点击区域
- ✨ 漂亮的深色主题 UI
- 🌈 数字颜色区分，更易阅读

**操作说明：**

- 左键点击：揭开格子
- 右键点击：插旗/取消插旗
- 点击"新游戏"：重新开始
- 点击"切换模式"：切换左键功能（扫雷/插旗）

---

### 🍅 番茄钟计时器 (pomodoro.html)

提高工作效率的时间管理工具

**功能特点：**

- ⏱️ 25分钟工作 + 5分钟休息的经典番茄工作法
- 📊 实时统计完成的番茄数量
- 💾 本地存储，数据永久保存
- 📈 今日番茄数和累计工作时长统计
- 🎵 每4个番茄后享受15分钟长休息
- 🌈 温暖的橙红色主题设计

**使用指南：**

1. 点击"开始"按钮启动计时
2. 专注工作25分钟
3. 计时结束会自动提醒休息
4. 查看统计了解工作效率

---

### ✅ 待办清单 (todolist.html)

简洁高效的任务管理工具

**功能特点：**

- ➕ 添加新待办事项
- ✅ 标记完成/未完成
- 🗑️ 删除待办事项
- 💾 本地存储，刷新不丢失
- 🎨 简洁美观的界面设计

---

## 🛠️ 技术栈

- **HTML5** - 语义化标签
- **CSS3** - 现代样式和动画
- **JavaScript** - 原生 JS，无任何框架依赖
- **LocalStorage** - 浏览器本地数据持久化

## 🚀 快速开始

### 运行方式

这些项目无需安装任何依赖，直接在浏览器中打开 HTML 文件即可运行：

```bash
# 方式一：直接双击 HTML 文件打开
minesweeper.html
pomodoro.html
todolist.html

# 方式二：使用本地服务器（推荐）
# 如果安装了 Python
python -m http.server 8000

# 如果使用了 VS Code
# 安装 Live Server 插件，右键点击 HTML 文件选择 "Open with Live Server"
```

## 📖 学习要点

通过这些项目，你可以学习到：

### HTML/CSS 技能

- ✅ 语义化 HTML 结构
- ✅ CSS Flexbox 布局
- ✅ CSS Grid 布局
- ✅ 渐变和阴影效果
- ✅ CSS 动画（@keyframes）
- ✅ 响应式设计

### JavaScript 技能

- ✅ DOM 操作和事件处理
- ✅ 计时器实现（setInterval）
- ✅ 状态管理
- ✅ LocalStorage 数据存储
- ✅ 随机数生成
- ✅ 递归算法

### 游戏逻辑

- ✅ 扫雷游戏：递归展开、相邻计数
- ✅ 番茄钟：状态切换、计时逻辑
- ✅ 待办清单：CRUD 操作

## 📝 项目结构

```
vue-daily-projects-2026/
├── minesweeper.html      # 扫雷游戏
├── pomodoro.html         # 番茄钟计时器
├── pomodoro.md           # 番茄钟详细文档
├── todolist.html         # 待办清单
├── todolist.md           # 待办清单详细文档
├── test.js               # JavaScript 练习代码
└── README.md             # 项目说明文档
```

## 🔧 调试工具

项目已配置 Chrome DevTools 测试，可以：

- 实时查看页面结构和样式
- 调试 JavaScript 代码
- 检查 LocalStorage 数据
- 监控网络请求

## 💡 开发建议

1. **先阅读代码**：仔细阅读每个项目的代码，理解实现原理
2. **动手修改**：尝试修改代码，实现自己的功能
3. **添加注释**：为代码添加注释，加深理解
4. **独立实现**：尝试不看源码，自己实现一遍

## 📚 学习资源

- [MDN Web Docs](https://developer.mozilla.org/) - 官方 Web 技术文档
- [CSS Tricks](https://css-tricks.com/) - CSS 技巧和教程
- [JavaScript.info](https://javascript.info/) - 现代 JavaScript 教程

## 🤝 贡献

欢迎提出 Issue 和 Pull Request！

## 📄 许可证

MIT License - 随意使用，学习交流

---

**制作于 2026 年 4 月** - Vue 学习之路 🚀
