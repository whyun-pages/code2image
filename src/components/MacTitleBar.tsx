import React from 'react';
import './MacTitleBar.css';

interface MacTitleBarProps {
  isDark?: boolean;
  isActive?: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
}

const MacTitleBar: React.FC<MacTitleBarProps> = ({ 
  isDark = false, 
  isActive = true,
}) => {
  return (
    <div className={`hed ${isDark ? 'dark' : ''} ${!isActive ? 'inactive' : ''}`}>
      <div 
        className="circle" 
        title="关闭"
      ></div>
      <div 
        className="circle" 
        title="最小化"
      ></div>
      <div 
        className="circle" 
        title="最大化"
      ></div>        
    </div>
  );
};

export default MacTitleBar;