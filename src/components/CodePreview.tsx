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

interface CodePreviewProps {
  code: string;
  language: string;
}

const CodePreview: React.FC<CodePreviewProps> = ({ code, language }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previewRef.current) {
      // 高亮代码
      Prism.highlightAll();
    }
  }, [code, language]);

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

  return (
    <div className="code-preview" ref={previewRef} id="code-preview-area">
      <browser-window class="browser-window">
        <div className="preview-header">
          <span className="window-title">代码预览</span>
        </div>
        <div className="preview-content">
          <pre className={`language-${getPrismLanguage(language)}`}>
            <code className={`language-${getPrismLanguage(language)}`}>
              {code || '// 在左侧输入代码以查看预览'}
            </code>
          </pre>
        </div>
      </browser-window>
    </div>
  );
};

export default CodePreview;