import React, { useRef, useEffect } from 'react';
import * as monaco from 'monaco-editor';
import './CodeEditor.css';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  highlightedLines?: number[];
  onToggleHighlight?: (lineNumber: number) => void;
  onToggleMultipleHighlight?: (lineNumbers: number[]) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, language, highlightedLines = [], onToggleHighlight, onToggleMultipleHighlight }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const monacoEditorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  useEffect(() => {
    if (editorRef.current) {
      // 创建Monaco编辑器
      monacoEditorRef.current = monaco.editor.create(editorRef.current, {
        value: value,
        language: language,
        theme: 'vs-dark',
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        insertSpaces: true,
        wordWrap: 'on',
        contextmenu: true,
        lineNumbers: 'on',
        glyphMargin: true,
      });

      // 监听内容变化
      const contentDisposable = monacoEditorRef.current.onDidChangeModelContent(() => {
        const currentValue = monacoEditorRef.current?.getValue() || '';
        onChange(currentValue);
      });

      // 添加行号区域的右键菜单监听
      if (onToggleHighlight) {
        // 监听行号区域的鼠标事件
        monacoEditorRef.current.onMouseDown((e) => {
          // 检查是否点击在行号区域（glyph margin）
          if (e.target.type === monaco.editor.MouseTargetType.GUTTER_LINE_NUMBERS && e.event.rightButton) {
            e.event.preventDefault();
            const lineNumber = e.target.position?.lineNumber;
            if (lineNumber) {
              // 创建自定义右键菜单
              showLineNumberContextMenu(e.event.browserEvent, lineNumber);
            }
          }
        });
      }

      // 添加编辑区域的右键菜单项
      if (onToggleMultipleHighlight) {
        // 注册右键菜单操作
        monacoEditorRef.current.addAction({
          id: 'highlight-selected-lines',
          label: '选中高亮',
          contextMenuGroupId: 'navigation',
          contextMenuOrder: 1.5,
          run: (editor) => {
            const selection = editor.getSelection();
            if (selection && !selection.isEmpty()) {
              const startLine = selection.startLineNumber;
              const endLine = selection.endLineNumber;
              const selectedLines = Array.from({ length: endLine - startLine + 1 }, (_, i) => startLine + i);
              const linesToAdd = selectedLines.filter(line => !highlightedLines.includes(line));
              if (linesToAdd.length > 0) {
                onToggleMultipleHighlight(linesToAdd);
              }
            }
          },
          precondition: 'editorHasSelection'
        });

        monacoEditorRef.current.addAction({
          id: 'remove-highlight-selected-lines',
          label: '取消选中高亮',
          contextMenuGroupId: 'navigation',
          contextMenuOrder: 1.6,
          run: (editor) => {
            const selection = editor.getSelection();
            if (selection && !selection.isEmpty()) {
              const startLine = selection.startLineNumber;
              const endLine = selection.endLineNumber;
              const selectedLines = Array.from({ length: endLine - startLine + 1 }, (_, i) => startLine + i);
              const linesToRemove = selectedLines.filter(line => highlightedLines.includes(line));
              if (linesToRemove.length > 0) {
                onToggleMultipleHighlight(linesToRemove);
              }
            }
          },
          precondition: 'editorHasSelection'
        });


      }

      // 创建行号右键菜单的函数
      const showLineNumberContextMenu = (event: MouseEvent, lineNumber: number) => {
        const isHighlighted = highlightedLines.includes(lineNumber);
        
        // 创建菜单元素
        const menu = document.createElement('div');
        menu.className = 'line-number-context-menu';
        menu.style.cssText = `
          position: fixed;
          top: ${event.clientY}px;
          left: ${event.clientX}px;
          background: #2d2d30;
          border: 1px solid #454545;
          border-radius: 4px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          z-index: 1000;
          min-width: 120px;
          padding: 4px 0;
          font-size: 13px;
          color: #cccccc;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        `;

        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.textContent = isHighlighted ? '关闭行高亮' : '开启行高亮';
        menuItem.style.cssText = `
          padding: 6px 12px;
          cursor: pointer;
          transition: background-color 0.1s;
        `;

        menuItem.addEventListener('mouseenter', () => {
          menuItem.style.backgroundColor = '#094771';
        });

        menuItem.addEventListener('mouseleave', () => {
          menuItem.style.backgroundColor = 'transparent';
        });

        menuItem.addEventListener('click', () => {
          if (onToggleHighlight) {
            onToggleHighlight(lineNumber);
          }
          document.body.removeChild(menu);
        });

        menu.appendChild(menuItem);
        document.body.appendChild(menu);

        // 点击其他地方关闭菜单
        const closeMenu = (e: MouseEvent) => {
          if (!menu.contains(e.target as Node)) {
            if (document.body.contains(menu)) {
              document.body.removeChild(menu);
            }
            document.removeEventListener('click', closeMenu);
          }
        };

        setTimeout(() => {
          document.addEventListener('click', closeMenu);
        }, 100);
      };



      return () => {
        contentDisposable.dispose();
        monacoEditorRef.current?.dispose();
      };
    }
  }, [onToggleHighlight, onToggleMultipleHighlight, highlightedLines]);

  // 当语言变化时更新Monaco编辑器的语言
  useEffect(() => {
    if (monacoEditorRef.current) {
      const model = monacoEditorRef.current.getModel();
      if (model) {
        monaco.editor.setModelLanguage(model, language);
      }
    }
  }, [language]);

  // 当外部value变化时更新编辑器内容
  useEffect(() => {
    if (monacoEditorRef.current && monacoEditorRef.current.getValue() !== value) {
      monacoEditorRef.current.setValue(value);
    }
  }, [value]);

  // 当高亮行变化时更新编辑器装饰
  useEffect(() => {
    if (monacoEditorRef.current) {
      const decorations = highlightedLines.map(lineNumber => ({
        range: new monaco.Range(lineNumber, 1, lineNumber, 1),
        options: {
          isWholeLine: true,
          className: 'highlighted-line',
          glyphMarginClassName: 'highlighted-line-glyph',
        }
      }));
      
      monacoEditorRef.current.deltaDecorations([], decorations);
    }
  }, [highlightedLines]);

  return (
    <div className="code-editor">
      <div className="editor-container" ref={editorRef}></div>
    </div>
  );
};

export default CodeEditor;