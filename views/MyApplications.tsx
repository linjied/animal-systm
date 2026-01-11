
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { MOCK_PETS } from '../constants';
import { Pet } from '../types';

interface Application {
  id: string;
  pet_id: string;
  status: string;
  created_at: string;
  pet?: Pet;
}

const MyApplications: React.FC = () => {
  const navigate = useNavigate();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();

      let allApps: Application[] = [];

      // 1. Fetch real apps from Supabase
      if (user) {
        const { data, error } = await supabase
          .from('applications')
          .select('*')
          .eq('user_id', user.id);

        if (!error && data) {
          allApps = [...data];
        }
      }

      // 2. Fetch mock apps from localStorage
      const localMockApps = JSON.parse(localStorage.getItem('mock_applications') || '[]');
      allApps = [...allApps, ...localMockApps];

      // 3. Attach pet info
      const enrichedApps = allApps.map(app => {
        const pet = MOCK_PETS.find(p => p.id === app.pet_id);
        return {
          ...app,
          pet,
          // UI formatting
          statusColor: app.status === '审核中' ? 'text-orange-500' : 'text-blue-500',
          statusBg: app.status === '审核中' ? 'bg-orange-50' : 'bg-blue-50',
          time: new Date(app.created_at).toLocaleDateString()
        };
      }).filter(app => app.pet); // Only show apps for pets we found

      setApps(enrichedApps as any);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f7f2] dark:bg-background-dark text-[#1c180d] dark:text-[#fcfbf8]">
      <header className="flex items-center p-4 sticky top-0 bg-[#f8f7f2]/80 dark:bg-background-dark/80 backdrop-blur-md z-20">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full bg-white/50 dark:bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">我的领养申请</h2>
      </header>

      <main className="p-4 space-y-4">
        {loading ? (
          <div className="flex justify-center p-10">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : apps.length === 0 ? (
          <div className="text-center p-10 space-y-4">
            <p className="opacity-40">暂无申请记录</p>
            <button onClick={() => navigate('/')} className="text-primary font-bold">去看看毛孩子</button>
          </div>
        ) : (
          apps.map((app: any) => (
            <div key={app.id} className="bg-white dark:bg-white/5 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex gap-4">
                <img src={app.pet.image} className="size-20 rounded-2xl object-cover" alt="" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold">{app.pet.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${app.statusBg} ${app.statusColor}`}>
                      {app.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#9c8749] mt-1">{app.pet.breed} · {app.pet.age}</p>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-[10px] opacity-40">申请日期: {app.time}</span>
                    <button onClick={() => navigate(`/pet/${app.pet.id}`)} className="text-xs font-bold text-primary">查看详情 &gt;</button>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-dashed border-gray-100 dark:border-gray-800 flex gap-2">
                <button className="flex-1 py-2 rounded-xl bg-gray-50 dark:bg-white/5 text-xs font-bold opacity-60">取消申请</button>
                <button className="flex-1 py-2 rounded-xl bg-primary text-[#1c180d] text-xs font-bold">补充资料</button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default MyApplications;
