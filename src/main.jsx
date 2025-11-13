import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import Chat from './Chat.jsx';
import HowItWorks from './HowItWorks.jsx';
import Features from './Features.jsx'; // 1. 새로 만든 페이지 import
import './index.css'

// 라우터(경로) 설정
const router = createBrowserRouter([
  {
    path: "/", // 기본 주소
    element: <App />, // App.jsx (랜딩 페이지)
  },
  {
    path: "/build", // /build 주소
    element: <Chat />, // Chat.jsx (채팅 페이지)
  },
  {
    path: "/how-it-works",
    element: <HowItWorks />,
  },
  {
    path: "/features", // 2. 새 경로 추가
    element: <Features />,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)