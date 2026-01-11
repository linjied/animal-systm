
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white dark:bg-background-dark overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[40%] bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[40%] bg-primary/5 rounded-full blur-3xl -z-10"></div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center pt-20">
        <div className="relative mb-12">
          <div className="w-64 h-64 bg-primary/20 rounded-full absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhRmotbaXb5zuDMDaqHGl0QfmY20mrLGJcxXvYgeu5W5AD9XYMmEzPeaxWKw6Iuy27rU8W2mw5FIcbY2QlQYmejR-bhc6kxg6phtjxJPf9HldKZFLJORA5R5BlqsZTu26ekJD876700WC_-Uy4ph80SO6FrzWcr-ChtVQWI4cx3eIoHFNqi-YhceB-ehJd7XpqHkXTSmiidK3AQdTJ9bo2fgLhR1Cy-7lpkNuXtFu0JIWQi0mLCCFrE99L_FdNva3wWv_x3k3WvX8v" 
            className="w-56 h-56 object-cover rounded-[3rem] rotate-3 shadow-2xl border-4 border-white dark:border-gray-800"
            alt="Cute pet"
          />
          <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 p-4 rounded-3xl shadow-xl flex items-center gap-2 -rotate-6">
            <span className="material-symbols-outlined text-primary text-2xl material-symbols-filled">favorite</span>
            <span className="font-bold text-sm">带我回家</span>
          </div>
        </div>

        <h1 className="text-4xl font-black tracking-tight text-[#1c180d] dark:text-[#fcfbf8] leading-tight mb-4">
          宠归家 <span className="text-primary text-5xl">.</span>
        </h1>
        <p className="text-[#9c8749] dark:text-[#cbb77d] text-base font-medium max-w-[260px] mx-auto leading-relaxed">
          在这里，每一只流浪的小精灵都能找到属于它们的避风港。
        </p>
      </div>

      <div className="p-8 space-y-4 mb-8">
        <button 
          onClick={() => navigate('/login')}
          className="w-full bg-primary hover:bg-primary/90 text-[#1c180d] font-bold text-lg h-16 rounded-3xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          登录账号
        </button>
        <button 
          onClick={() => navigate('/register')}
          className="w-full bg-white dark:bg-[#322d1a] border-2 border-primary/20 dark:border-primary/40 text-primary font-bold text-lg h-16 rounded-3xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          注册加入
        </button>
        <div className="pt-4">
          <button 
            onClick={() => navigate('/')}
            className="text-[#9c8749] text-sm font-bold flex items-center justify-center gap-1 mx-auto"
          >
            先随便逛逛 <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
