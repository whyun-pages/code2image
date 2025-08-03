import React, { useState } from 'react';
import './LineHighlighter.css';

interface LineHighlighterProps {
  highlightedLines: number[];
  onChange: (lines: number[]) => void;
}

const LineHighlighter: React.FC<LineHighlighterProps> = ({ highlightedLines, onChange }) => {
  const [inputValue, setInputValue] = useState(highlightedLines.join(', '));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    // 解析输入的行号
    const lines = value
      .split(',')
      .map(line => {
        const trimmed = line.trim();
        // 支持范围输入，如 "3-5"
        if (trimmed.includes('-')) {
          const [start, end] = trimmed.split('-').map(n => parseInt(n.trim()));
          if (!isNaN(start) && !isNaN(end) && start <= end) {
            return Array.from({ length: end - start + 1 }, (_, i) => start + i);
          }
          return [];
        }
        const num = parseInt(trimmed);
        return isNaN(num) ? [] : [num];
      })
      .flat()
      .filter((line, index, arr) => line > 0 && arr.indexOf(line) === index) // 去重且大于0
      .sort((a, b) => a - b);
    
    onChange(lines);
  };

  const clearHighlight = () => {
    setInputValue('');
    onChange([]);
  };

  const addSampleHighlight = () => {
    const sample = [2, 4];
    setInputValue(sample.join(', '));
    onChange(sample);
  };

  return (
    <div className="line-highlighter">
      <div className="highlighter-header">
        <label htmlFor="highlight-input">高亮行:</label>
        <div className="highlighter-actions">
          <button 
            type="button" 
            className="btn-clear" 
            onClick={clearHighlight}
            title="清除所有高亮"
          >
            清除
          </button>
          <button 
            type="button" 
            className="btn-sample" 
            onClick={addSampleHighlight}
            title="示例高亮"
          >
            示例
          </button>
        </div>
      </div>
      <input
        id="highlight-input"
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="输入行号，用逗号分隔。支持范围：1-3, 5, 7-9"
        className="highlight-input"
      />
      <div className="highlight-info">
        {highlightedLines.length > 0 && (
          <span className="highlight-count">
            已选择 {highlightedLines.length} 行: {highlightedLines.join(', ')}
          </span>
        )}
      </div>
    </div>
  );
};

export default LineHighlighter;