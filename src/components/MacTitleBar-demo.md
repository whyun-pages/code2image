# MacTitleBar 组件改进

## 🎯 改进的功能

我已经为您的 MacTitleBar 组件进行了全面的改进，现在它更加逼真和功能丰富！

## ✨ 新增特性

### 🎨 视觉效果
- **真实的Mac按钮颜色**：红色(关闭)、黄色(最小化)、绿色(最大化)
- **渐变背景**：仿真的Mac标题栏背景效果
- **悬停交互**：鼠标悬停时显示功能图标
- **按下反馈**：点击时的缩放动画效果
- **阴影效果**：立体感的按钮阴影

### 🌙 主题支持
- **浅色主题**：经典的Mac浅色标题栏
- **深色主题**：支持深色模式的标题栏
- **窗口状态**：激活/非激活窗口的不同显示

### 🔧 功能增强
- **点击事件**：每个按钮都支持自定义点击处理
- **工具提示**：悬停显示按钮功能说明
- **拖拽支持**：标题栏区域支持窗口拖拽
- **TypeScript**：完整的类型定义支持

## 🎨 样式特性

### 按钮悬停效果
- **关闭按钮**：显示 × 图标
- **最小化按钮**：显示 — 横线
- **最大化按钮**：显示 ⤢ 扩展图标

### 交互动画
- **悬停放大**：按钮轻微放大（1.1倍）
- **点击缩小**：按钮按下效果（0.95倍）
- **平滑过渡**：0.15s的流畅动画

## 🚀 使用方法

### 基础用法
```tsx
import MacTitleBar from './components/MacTitleBar';

// 简单使用
<MacTitleBar />
```

### 完整功能
```tsx
<MacTitleBar 
  isDark={false}          // 是否使用深色主题
  isActive={true}         // 窗口是否激活
  onClose={() => console.log('关闭')}
  onMinimize={() => console.log('最小化')}
  onMaximize={() => console.log('最大化')}
/>
```

### 深色主题
```tsx
<MacTitleBar isDark={true} />
```

### 非激活状态
```tsx
<MacTitleBar isActive={false} />
```

## 📱 在代码预览中使用

您可以将这个组件集成到 CodePreview 组件中，为代码预览窗口添加Mac风格的标题栏：

```tsx
// 在 CodePreview.tsx 中使用
import MacTitleBar from './MacTitleBar';

const CodePreview = ({ code, language, highlightedLines }) => {
  return (
    <div className="code-preview">
      <div className="browser-window">
        <MacTitleBar />
        <div className="preview-content">
          {/* 现有的代码预览内容 */}
        </div>
      </div>
    </div>
  );
};
```

## 🎯 设计亮点

- **像素级还原**：基于真实macOS的视觉设计
- **流畅动画**：细腻的交互反馈
- **无障碍支持**：完整的工具提示和键盘导航
- **响应式设计**：适配各种屏幕尺寸
- **高性能**：使用CSS3硬件加速

现在您的MacTitleBar组件拥有了专业级的视觉效果和交互体验！🎉