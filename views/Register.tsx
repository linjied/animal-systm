import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNextStep = () => {
    if (!agree) {
      setError('请先同意服务协议');
      return;
    }
    if (!email.includes('@')) {
      setError('请输入有效的邮箱地址');
      return;
    }
    setError(null);
    setStep(1);
  };

  const handleRegister = async () => {
    if (password.length < 6) {
      setError('密码长度至少为6位');
      return;
    }
    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;
      alert('注册成功！请查收邮件确认（如果启用了邮件验证）。');
      navigate('/login');
    } catch (err: any) {
      setError(err.message || '注册失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark px-6 overflow-hidden">
      <header className="flex items-center py-4 justify-between">
        <button
          onClick={() => step === 1 ? setStep(0) : navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-white/5 shadow-sm active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">{step === 1 ? 'arrow_back' : 'close'}</span>
        </button>
        <div className="flex gap-1.5">
          <div className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step >= 0 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`}></div>
        </div>
        <div className="w-10"></div>
      </header>

      <div className="pt-8 pb-6 transition-all duration-500">
        <h1 className="text-[32px] font-black leading-tight tracking-tight text-[#1c180d] dark:text-[#fcfbf8]">
          {step === 0 ? '开启缘分之旅' : '设置安全密码'}
        </h1>
        <p className="text-[#9c8749] text-sm mt-2 font-medium">
          {step === 0 ? '加入宠归家，给流浪的小生命一个避风港' : '请设置一个安全的密码以保护您的账号'}
        </p>
      </div>

      {step === 0 && (
        <div className="flex flex-col gap-6 animate-[fadeIn_0.3s_ease-out]">
          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold animate-pulse">
              {error}
            </div>
          )}
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1c180d]/50 dark:text-white/50 ml-1">邮箱地址</p>
              <div className="flex items-center bg-white dark:bg-[#1c1c1a] border-2 border-primary/5 rounded-3xl h-16 px-6 focus-within:border-primary transition-all">
                <span className="material-symbols-outlined text-primary mr-3" style={{ fontSize: '20px' }}>mail</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-base p-0"
                  placeholder="请输入邮箱"
                />
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 py-2">
            <button
              onClick={() => setAgree(!agree)}
              className={`flex-shrink-0 h-6 w-6 rounded-lg border-2 flex items-center justify-center transition-all ${agree ? 'bg-primary border-primary' : 'border-primary/20 bg-white dark:bg-white/5'}`}
            >
              {agree && <span className="material-symbols-outlined text-white text-base">check</span>}
            </button>
            <p className="text-xs text-[#9c8749] leading-relaxed">
              我已阅读并同意 <span className="text-primary font-bold">《宠归家领养协议》</span>、<span className="text-primary font-bold">《隐私权政策》</span> 以及 <span className="text-primary font-bold">《社区行为规范》</span>
            </p>
          </div>

          <button
            onClick={handleNextStep}
            className="w-full bg-primary hover:bg-primary/90 text-[#1c180d] font-bold text-lg h-16 rounded-3xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2"
          >
            <span>下一步</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-6 animate-[fadeIn_0.3s_ease-out]">
          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold animate-pulse">
              {error}
            </div>
          )}
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1c180d]/50 dark:text-white/50 ml-1">设置密码</p>
              <div className="relative flex items-center bg-white dark:bg-[#1c1c1a] border-2 border-primary/5 rounded-3xl h-16 px-6 focus-within:border-primary transition-all">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-base p-0"
                  placeholder="至少6位数字或字母"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="material-symbols-outlined text-[#9c8749]"
                >
                  {showPassword ? 'visibility' : 'visibility_off'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1c180d]/50 dark:text-white/50 ml-1">确认密码</p>
              <div className="flex items-center bg-white dark:bg-[#1c1c1a] border-2 border-primary/5 rounded-3xl h-16 px-6 focus-within:border-primary transition-all">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-base p-0"
                  placeholder="请再次输入密码"
                />
                {confirmPassword && (
                  <span className={`material-symbols-outlined ${password === confirmPassword ? 'text-green-500' : 'text-red-400'}`}>
                    {password === confirmPassword ? 'check_circle' : 'error'}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-[#1c180d] font-bold text-lg h-16 rounded-3xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4 flex items-center justify-center"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-[#1c180d]/20 border-t-[#1c180d] rounded-full animate-spin"></div>
            ) : (
              <div className="flex items-center gap-2">
                <span>完成注册</span>
                <span className="material-symbols-outlined material-symbols-filled">celebration</span>
              </div>
            )}
          </button>
        </div>
      )}

      <div className="mt-auto pb-8 flex flex-col items-center gap-6">
        <p className="text-sm text-[#9c8749] font-medium">
          已有账号？ <button onClick={() => navigate('/login')} className="text-[#1c180d] dark:text-white font-black underline underline-offset-4">立即登录</button>
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default Register;
