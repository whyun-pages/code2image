import React from 'react';
import './Navbar.css';

interface NavbarProps {
  onDownload: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onDownload }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Code2Image</h1>
      </div>
      <div className="navbar-actions">
        <button className="btn-download" onClick={onDownload}>
          下载 PNG
        </button>
      </div>
    </nav>
  );
};

export default Navbar;