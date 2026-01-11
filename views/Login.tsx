
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

interface LoginProps {
  onLogin?: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('请输入邮箱和密码');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      onLogin?.();
    } catch (err: any) {
      setError(err.message || '登录失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message || '社交登录失败');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark px-6 overflow-hidden">
      <header className="flex items-center py-4 justify-between bg-transparent">
        <button
          onClick={() => navigate('/landing')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 dark:bg-white/10 shadow-sm transition-transform active:scale-90"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">登录</h2>
      </header>

      <div className="pt-4 flex justify-center animate-[bounce_3s_infinite]">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGuqj0Fgb20sMYD5GpVaAB-Sh1Kuc9hcBNEXnPj7Tn2F_An9ZeHBi3fzbtTvhIwMzw83Sx3cxWQGva-pUOTH1COihTlIs3plcExKJxagOyA2EXJ_VT79aO12x9Zqq30M9M1AlhdcWKi7zzuy7awjhbesR9L_joq7fx4dB_623BPtOAbjAEaUNVw22loe5nBvMDv1F9qftM4brt8U_KAqVKEqxOd0AT4vwSpQAuGz0QBGISCJvT1LSJHz9Vglg621WPC75Gbz5Fm5g1"
          className="h-48 object-contain"
          alt="Illustration"
        />
      </div>

      <div className="pb-2 pt-6 text-center">
        <h1 className="text-[28px] font-black tracking-tight text-[#1c180d] dark:text-[#fcfbf8]">欢迎回来</h1>
        <p className="text-[#9c8749] text-sm mt-2 font-medium italic">“家”一直在等你。</p>
      </div>

      <div className="flex flex-col gap-6 py-8">
        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold animate-pulse">
            {error}
          </div>
        )}
        <div className="space-y-4">
          <div className="group">
            <p className="text-sm font-bold pb-2 ml-1 text-[#1c180d]/60 dark:text-white/60">邮箱</p>
            <div className="flex items-center rounded-3xl border-2 border-primary/10 bg-white dark:bg-[#1c1c1a] h-16 px-6 focus-within:border-primary transition-all">
              <span className="material-symbols-outlined text-primary mr-3" style={{ fontSize: '20px' }}>mail</span>
              <input
                type="email"
                className="w-full bg-transparent border-none focus:ring-0 p-0 text-base"
                placeholder="请输入邮箱"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="group">
            <p className="text-sm font-bold pb-2 ml-1 text-[#1c180d]/60 dark:text-white/60">密码</p>
            <div className="relative flex items-center rounded-3xl border-2 border-primary/10 bg-white dark:bg-[#1c1c1a] h-16 px-6 focus-within:border-primary transition-all">
              <span className="material-symbols-outlined text-primary mr-3" style={{ fontSize: '20px' }}>lock</span>
              <input
                type="password"
                className="w-full bg-transparent border-none focus:ring-0 p-0 text-base"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-[#1c180d] font-bold text-lg h-16 rounded-3xl transition-all active:scale-[0.98] shadow-lg shadow-primary/20 flex items-center justify-center disabled:opacity-50"
        >
          {loading ? (
            <div className="w-6 h-6 border-4 border-[#1c180d]/20 border-t-[#1c180d] rounded-full animate-spin"></div>
          ) : (
            '立即登录'
          )}
        </button>

        <div className="flex justify-between px-2">
          <button className="text-[#9c8749] text-sm font-bold">忘记密码？</button>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-[#9c8749] font-medium">还没有账号？</span>
            <button
              onClick={() => navigate('/register')}
              className="text-primary font-bold hover:underline"
            >
              注册
            </button>
          </div>
        </div>
      </div>

      <div className="mt-auto pb-8">
        <div className="flex items-center gap-4 py-6">
          <div className="h-[1px] flex-1 bg-primary/10"></div>
          <span className="text-[#9c8749] text-[10px] font-black uppercase tracking-[0.2em]">社交账号快捷登录</span>
          <div className="h-[1px] flex-1 bg-primary/10"></div>
        </div>
        <div className="flex justify-center gap-10">
          <button
            onClick={() => handleSocialLogin('github')}
            disabled={loading}
            className="flex flex-col items-center gap-2 group disabled:opacity-50"
          >
            <div className="size-16 rounded-3xl border-2 border-primary/5 flex items-center justify-center bg-white dark:bg-white/5 group-active:scale-90 transition-transform relative overflow-hidden">
              <span className="material-symbols-outlined text-[#1c180d] dark:text-white text-3xl">terminal</span>
            </div>
            <span className="text-[#9c8749] text-[10px] font-bold">GitHub</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
