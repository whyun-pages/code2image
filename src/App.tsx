import { useState } from 'react'
import html2canvas from 'html2canvas'
import Navbar from './components/Navbar'
import CodeEditor from './components/CodeEditor'
import CodePreview from './components/CodePreview'
import LanguageSelector from './components/LanguageSelector'
// import LineHighlighter from './components/LineHighlighter'
import './App.css'
import MacTitleBar from './components/MacTitleBar'

function App() {
  const [code, setCode] = useState(`function demonstrateLineHighlight() {
  // 在左侧行号区域右键点击来切换高亮
  console.log("右键点击左侧行号试试!");
  
  let result = calculate();
  if (result.isValid) {
    return result.data; // 试试右键点击行号
  }
  
  throw new Error("计算失败");
}

demonstrateLineHighlight();`)
  const [language, setLanguage] = useState('javascript')
  const [highlightedLines, setHighlightedLines] = useState<number[]>([3, 7])

  const handleDownload = async () => {
    const element = document.querySelector('.image-container') as HTMLElement
    if (element) {
      try {
        const canvas = await html2canvas(element, {
          backgroundColor: '#ffffff',
          scale: 2,
          useCORS: true,
        })
        
        const link = document.createElement('a')
        link.download = `code-preview-${Date.now()}.png`
        link.href = canvas.toDataURL()
        link.click()
      } catch (error) {
        console.error('下载失败:', error)
        alert('下载失败，请重试')
      }
    }
  }

  return (
    <div className="app">
      <Navbar onDownload={handleDownload} />
      <div className="main-content">
        <div className="left-panel">
          <LanguageSelector value={language} onChange={setLanguage} />
          {/* <LineHighlighter 
            highlightedLines={highlightedLines}
            onChange={setHighlightedLines}
          /> */}
          <MacTitleBar />
          <CodeEditor
            value={code}
            onChange={setCode}
            language={language}
            highlightedLines={highlightedLines}
            onToggleHighlight={(lineNumber) => {
              setHighlightedLines(prev => 
                prev.includes(lineNumber)
                  ? prev.filter(line => line !== lineNumber)
                  : [...prev, lineNumber].sort((a, b) => a - b)
              );
            }}
            onToggleMultipleHighlight={(lineNumbers) => {
              setHighlightedLines(prev => {
                const newSet = new Set(prev);
                lineNumbers.forEach(line => {
                  if (newSet.has(line)) {
                    newSet.delete(line);
                  } else {
                    newSet.add(line);
                  }
                });
                return Array.from(newSet).sort((a, b) => a - b);
              });
            }}
          />
        </div>
        {
        <div className="right-panel">
          <CodePreview 
            code={code} 
            language={language} 
            highlightedLines={highlightedLines}
          />
        </div>
        }
      </div>
    </div>
  )
}

export default App
