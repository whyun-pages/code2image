import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
// 导入需要的语言支持
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';
import './CodePreview.css';
import MacTitleBar from './MacTitleBar';

interface CodePreviewProps {
  code: string;
  language: string;
  highlightedLines?: number[];
}

const CodePreview: React.FC<CodePreviewProps> = ({ code, language, highlightedLines = [] }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 当代码或语言变化时重新渲染
  }, [code, language, highlightedLines]);

  // 映射语言名称到Prism支持的语言
  const getPrismLanguage = (lang: string): string => {
    const languageMap: { [key: string]: string } = {
      'javascript': 'javascript',
      'typescript': 'typescript',
      'python': 'python',
      'java': 'java',
      'c': 'c',
      'cpp': 'cpp',
      'c++': 'cpp',
      'go': 'go',
      'rust': 'rust',
      'html': 'markup',
      'css': 'css',
      'xml': 'markup',
      'jsx': 'javascript',
      'tsx': 'typescript'
    };
    return languageMap[lang.toLowerCase()] || 'javascript';
  };

  // 渲染带行号和语法高亮的代码
  const renderCodeWithLines = () => {
    const codeLines = (code || '// 在左侧输入代码以查看预览').split('\n');
    const prismLanguage = getPrismLanguage(language);
    
    return codeLines.map((line, index) => {
      // 对每一行进行语法高亮
      let highlightedLine = line || ' ';
      if (line.trim() && Prism.languages[prismLanguage]) {
        try {
          highlightedLine = Prism.highlight(line, Prism.languages[prismLanguage], prismLanguage);
        } catch (_error: unknown) {
          // 如果高亮失败，使用原始文本
          highlightedLine = line;
        }
      }
      
      return (
        <div 
          key={index} 
          className={`preview-line ${highlightedLines.includes(index + 1) ? 'highlighted-preview-line' : ''}`}
        >
          <span className="line-number">{index + 1}</span>
          <span 
            className="line-content"
            dangerouslySetInnerHTML={{ __html: highlightedLine }}
          />
        </div>
      );
    });
  };

  return (
    <div className="code-preview" ref={previewRef} id="code-preview-area">
        <div className="preview-header">
          <span className="window-title">代码预览</span>
        </div>
        <div className="image-container">
          <MacTitleBar />
          <div className="preview-content">
            <pre className={`language-${getPrismLanguage(language)}`}>
              <code className={`language-${getPrismLanguage(language)} code-with-lines`}>
                {renderCodeWithLines()}
              </code>
            </pre>
          </div>
        </div>
    </div>
  );
};

export default CodePreview;