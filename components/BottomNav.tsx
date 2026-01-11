
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: '发现', icon: 'explore', path: '/' },
    { label: '关注', icon: 'favorite', path: '/likes' },
    { label: '消息', icon: 'chat_bubble', path: '/messages' },
    { label: '我的', icon: 'person', path: '/profile' }
  ];

  return (
    <nav className="h-20 bg-white/90 dark:bg-[#1c180d]/90 backdrop-blur-lg border-t border-[#f4f0e7] dark:border-[#322d1a] flex items-center justify-around px-6 z-30 shrink-0">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '');
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-[#9c8749] dark:text-[#cbb77d]'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'material-symbols-filled' : ''}`} style={{ fontSize: '28px' }}>
              {item.icon}
            </span>
            <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
