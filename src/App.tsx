import { useState } from 'react'
import html2canvas from 'html2canvas'
import Navbar from './components/Navbar'
import CodeEditor from './components/CodeEditor'
import CodePreview from './components/CodePreview'
import LanguageSelector from './components/LanguageSelector'
import './App.css'

function App() {
  const [code, setCode] = useState(`function hello() {
  console.log("Hello, World!");
  return "Welcome to Code2Image!";
}

hello();`)
  const [language, setLanguage] = useState('javascript')

  const handleDownload = async () => {
    const element = document.getElementById('code-preview-area')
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
          <CodeEditor
            value={code}
            onChange={setCode}
            language={language}
          />
        </div>
        <div className="right-panel">
          <CodePreview code={code} language={language} />
        </div>
      </div>
    </div>
  )
}

export default App
