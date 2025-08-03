import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 简化的Monaco Editor环境配置
(window as unknown as { MonacoEnvironment: unknown }).MonacoEnvironment = {
  getWorker: function () {
    return {
      postMessage: function () {},
      addEventListener: function () {},
      removeEventListener: function () {},
      terminate: function () {},
      onmessage: null,
      onerror: null
    };
  }
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
