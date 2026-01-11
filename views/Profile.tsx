import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

interface ProfileProps {
  onLogout?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  // Use profile data or fallback to defaults
  const userData = profile || {
    name: '极简用户',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQcVmqsg5s7NVatbVISBOvgZWtnkTkZquAFYwFNhmvWcfdiE4lsiNz-mEAJnyFNAUn44h6NrihZPBQ6vku0mYiryqWfBR13KZh0jwk0OLLVUvBpwTqnJdR2otjBcDKmyM-RPHgaarIKufF1jSd0JvfuBYZzvX7XH5EUiNsf-uV9RTCBRb0FzerfoVpbku-fSvctGH12gQbKO3Q5_EIAKJcaOkR8PFidieNi_SpoppQNRiB0aD8A3k6SXULNyU2B2bP0-dRvr3VvD9',
    credit_score: 98,
    following_count: 0,
    likes_count: 0,
    adopting_count: 0
  };

  const managementIcons = [
    { icon: 'assignment', label: '我的申请', badge: userData.adopting_count, color: 'bg-blue-500', path: '/my-applications' },
    { icon: 'favorite', label: '我的收藏', badge: userData.likes_count, color: 'bg-pink-500', path: '/likes' },
    { icon: 'pets', label: '我的发布', badge: 0, color: 'bg-orange-500', path: '/publish' },
    { icon: 'history', label: '足迹', badge: 0, color: 'bg-purple-500', path: '/history' }
  ];

  const serviceList = [
    { icon: 'verified_user', label: '实名认证', extra: '已认证' },
    { icon: 'volunteer_activism', label: '义工招募', extra: '立即申请' },
    { icon: 'shield_moon', label: '关怀保障', extra: '保险计划' },
    { icon: 'help', label: '帮助中心', extra: '' },
    { icon: 'info', label: '关于宠归家', extra: 'v1.2.0' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f7f2] dark:bg-background-dark text-[#1c180d] dark:text-[#fcfbf8] pb-24">
      <div className="absolute top-0 w-full h-48 bg-gradient-to-b from-primary/20 to-transparent -z-0"></div>

      <header className="relative z-10 p-4 flex justify-between items-center">
        <button className="size-10 flex items-center justify-center rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md">
          <span className="material-symbols-outlined text-xl">settings</span>
        </button>
        <button onClick={() => navigate('/messages')} className="size-10 flex items-center justify-center rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md">
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
      </header>

      <main className="relative z-10 px-4">
        <div className="flex items-center gap-4 py-6">
          <div className="relative">
            <div className="size-20 rounded-full border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden bg-white">
              <img src={userData.avatar} className="w-full h-full object-cover" alt="Avatar" />
            </div>
            <div className="absolute -bottom-1 -right-1 size-6 bg-primary rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
              <span className="material-symbols-outlined text-[14px] text-white material-symbols-filled">add</span>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-black">{userData.name}</h2>
            <p className="text-[#9c8749] text-xs font-medium mt-1">领养助力家 · 上海</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1c180d] to-[#3d3725] rounded-3xl p-5 shadow-xl text-white overflow-hidden relative mb-6">
          <div className="absolute top-0 right-0 opacity-10 translate-x-1/4 -translate-y-1/4">
            <span className="material-symbols-outlined text-[120px]">verified</span>
          </div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-primary text-[10px] font-black uppercase tracking-widest">Adoption Credit</p>
              <h3 className="text-xl font-bold mt-1">领养信用等级：极好</h3>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-primary">{userData.credit_score}</span>
              <span className="text-xs opacity-60 ml-1">分</span>
            </div>
          </div>
          <div className="mt-4 relative z-10">
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${userData.credit_score}%` }}></div>
            </div>
            <div className="flex justify-between mt-2 text-[10px] opacity-60 font-medium">
              <span>普通</span>
              <span>良好</span>
              <span>极好</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-6">
          {managementIcons.map(item => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-white/5 rounded-2xl shadow-sm active:scale-95 transition-transform"
            >
              <div className={`size-12 rounded-2xl ${item.color} text-white flex items-center justify-center relative shadow-lg shadow-black/5`}>
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 bg-red-500 border-2 border-white dark:border-gray-800 rounded-full text-[10px] flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold opacity-80">{item.label}</span>
            </button>
          ))}
        </div>

        <section className="bg-white dark:bg-white/5 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
          <div className="divide-y divide-gray-50 dark:divide-white/5">
            {serviceList.map(item => (
              <button key={item.label} className="w-full flex items-center justify-between p-4 active:bg-gray-50 dark:active:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">{item.icon}</span>
                  <span className="text-sm font-bold opacity-90">{item.label}</span>
                </div>
                <div className="flex items-center gap-1 opacity-40">
                  <span className="text-xs font-medium">{item.extra}</span>
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <button
          onClick={onLogout}
          className="w-full py-4 rounded-2xl border-2 border-red-500/10 text-red-500 font-bold text-sm mb-8 active:bg-red-50 transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-base">logout</span>
          退出当前账号
        </button>
      </main>

      <div className="fixed bottom-24 right-6 z-50">
        <button className="flex items-center justify-center size-14 bg-primary text-[#1c180d] rounded-2xl shadow-2xl shadow-primary/40 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-3xl font-bold">add</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
