import React, { useRef, useEffect } from 'react';
import * as monaco from 'monaco-editor';
import './CodeEditor.css';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, language }) => {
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
      });

      // 监听内容变化
      const disposable = monacoEditorRef.current.onDidChangeModelContent(() => {
        const currentValue = monacoEditorRef.current?.getValue() || '';
        onChange(currentValue);
      });

      return () => {
        disposable.dispose();
        monacoEditorRef.current?.dispose();
      };
    }
  }, []);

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

  return (
    <div className="code-editor">
      <div className="editor-container" ref={editorRef}></div>
    </div>
  );
};

export default CodeEditor;