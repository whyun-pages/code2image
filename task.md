# code2image
一个代码预览工具，左侧是代码输入框，右侧是代码预览区域。预览生成的html可以转化为png图标进行下载。
网页顶部需要有一个导航菜单，用来放置各种功能按钮，其中包括下载按钮。

左侧可以输入任意的语言，比如说 c c++ go java rust JavaScript html css python 等，有一个下拉框可以用来选择语言。
右侧使用 @zachleat/browser-window 来将代码块包裹起来，里面的用 prismjs 进行渲染。

## 技术栈
react vite typescript monaco-editor prismjs html2canvas @zachleat/browser-window

