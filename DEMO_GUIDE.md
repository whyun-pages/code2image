# 右键菜单高亮功能演示指南

## 🎯 新增功能：右键菜单行高亮

现在您可以通过右键点击代码行来快速开启或关闭行高亮功能！

## 🚀 使用方法

### 1. 基本操作
1. 在Monaco编辑器中的任意代码行右击
2. 在弹出的右键菜单中找到"切换行高亮"选项
3. 点击该选项即可切换当前行的高亮状态

### 2. 智能切换
- **未高亮的行**：右键 → "切换行高亮" → 开启高亮（金黄色背景）
- **已高亮的行**：右键 → "切换行高亮" → 关闭高亮

### 3. 视觉反馈
- **高亮行**：显示为金黄色半透明背景，左侧有金色边框
- **右键菜单**：深色主题，符合Monaco编辑器风格

## 💡 应用场景

### 🎓 教学演示
```javascript
function teachingExample() {
  console.log("这是重要的概念"); // 右键高亮此行
  let result = calculate();     // 右键高亮此行
  return result;
}
```

### 🐛 代码调试
```javascript
function debugExample() {
  let data = fetchData();
  if (data.isValid) {           // 右键高亮问题行
    return processData(data);
  }
  throw new Error("Invalid");   // 右键高亮错误行
}
```

### 📝 代码审查
```javascript
function reviewExample() {
  // 需要优化的代码块
  for (let i = 0; i < arr.length; i++) {  // 右键标记需优化
    if (arr[i].condition) {               // 右键标记逻辑复杂
      result.push(transform(arr[i]));
    }
  }
}
```

## 🎨 视觉特性

- **高亮效果**：金黄色半透明背景（rgba(255, 215, 0, 0.2)）
- **边框指示**：左侧3px金色边框
- **右键菜单**：Monaco深色主题风格
- **即时反馈**：点击后立即生效

## 🔧 技术实现

- 使用Monaco Editor的`addAction` API
- 集成到标准右键菜单中
- 自动检测光标位置获取行号
- 状态管理与视觉效果同步

## 🎯 快速体验

1. 在编辑器中输入一些代码
2. 在第2行右击 → "切换行高亮"
3. 在第4行右击 → "切换行高亮"  
4. 观察高亮效果
5. 再次右击已高亮的行来关闭高亮

现在就试试这个强大的交互功能吧！🎉