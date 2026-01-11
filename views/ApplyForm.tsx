
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { Pet } from '../types';

const ApplyForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPet(id);
    }
  }, [id]);

  const fetchPet = async (petId: string) => {
    const { data } = await supabase.from('pets').select('*').eq('id', petId).single();
    if (data) setPet(data as Pet);
  };

  const [formData, setFormData] = useState({
    name: '',
    job: '',
    contact: '',
    housing: '自有住房',
    experience: '有经验',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert('请先登录');
        navigate('/login');
        return;
      }

      const IS_MOCK_PET = [
        '11111111-1111-1111-1111-111111111111',
        '22222222-2222-2222-2222-222222222222',
        '33333333-3333-3333-3333-333333333333',
        '44444444-4444-4444-4444-444444444444'
      ].includes(id || '');

      if (!IS_MOCK_PET) {
        const { error } = await supabase.from('applications').insert({
          pet_id: id,
          user_id: user.id,
          ...formData
        });
        if (error) throw error;
      } else {
        console.log('Mock pet application - saving to localStorage');
        const mockApps = JSON.parse(localStorage.getItem('mock_applications') || '[]');
        mockApps.push({
          id: `mock-${Date.now()}`,
          pet_id: id,
          user_id: user.id,
          status: '审核中',
          created_at: new Date().toISOString(),
          ...formData
        });
        localStorage.setItem('mock_applications', JSON.stringify(mockApps));
      }

      alert('申请已提交！我们会尽快联系您。');
      navigate('/success');
    } catch (error: any) {
      alert('提交失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-[#1a170d] pb-32">
      {/* Top Nav */}
      <div className="sticky top-0 z-50 flex items-center bg-white/80 dark:bg-[#1a170d]/80 backdrop-blur-md p-4 border-b border-[#e8e2ce]/30">
        <button
          onClick={() => navigate(-1)}
          className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">填写领养申请</h2>
      </div>

      <main className="p-4">
        {/* Banner */}
        <div className="relative h-32 w-full overflow-hidden rounded-xl bg-primary/10 flex items-center justify-center px-6">
          <div className="z-10 text-center">
            <p className="text-primary font-bold text-lg">开启一段新缘分</p>
            <p className="text-sm opacity-70">请如实填写以下信息，帮助我们更好地了解您</p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-20">
            <span className="material-symbols-outlined text-8xl text-primary">pets</span>
          </div>
        </div>

        {/* Section: Personal Info */}
        <section className="mt-8 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">person</span> 个人信息
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium pb-2">姓名</p>
              <input
                className="w-full rounded-xl border border-[#e8e2ce] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 px-4 focus:ring-2 focus:ring-primary/50"
                placeholder="请输入您的真实姓名"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <p className="text-sm font-medium pb-2">职业</p>
              <input
                className="w-full rounded-xl border border-[#e8e2ce] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 px-4 focus:ring-2 focus:ring-primary/50"
                placeholder="您的工作行业"
                value={formData.job}
                onChange={e => setFormData({ ...formData, job: e.target.value })}
              />
            </div>
            <div>
              <p className="text-sm font-medium pb-2">联系方式</p>
              <input
                className="w-full rounded-xl border border-[#e8e2ce] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 px-4 focus:ring-2 focus:ring-primary/50"
                placeholder="手机号码或微信"
                value={formData.contact}
                onChange={e => setFormData({ ...formData, contact: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* Section: Lifestyle */}
        <section className="mt-8 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">home_health</span> 生活状况
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium pb-2">住房情况</p>
              <div className="flex gap-3">
                {['自有住房', '租赁住房'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFormData({ ...formData, housing: item })}
                    className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${formData.housing === item ? 'border-primary bg-primary/10' : 'border-[#e8e2ce] dark:border-gray-700'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium pb-2">养宠经验</p>
              <div className="flex gap-3">
                {['有经验', '无经验'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFormData({ ...formData, experience: item })}
                    className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${formData.experience === item ? 'border-primary bg-primary/10' : 'border-[#e8e2ce] dark:border-gray-700'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Message */}
        <section className="mt-8 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">favorite</span> 申请寄语
          </h3>
          <div>
            <p className="text-sm font-medium pb-2">为什么要领养？</p>
            <textarea
              className="w-full rounded-xl border border-[#e8e2ce] dark:border-gray-700 bg-white dark:bg-gray-800 min-h-[120px] p-4 focus:ring-2 focus:ring-primary/50"
              placeholder="请分享您想领养的原因，以及您对未来的规划，让原主人更了解您..."
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/95 dark:bg-[#1a170d]/95 backdrop-blur-md p-4 border-t border-[#e8e2ce]/30 z-50">
        <button
          onClick={handleSubmit}
          className="w-full bg-primary hover:bg-[#e0ae1f] text-white text-lg font-bold py-4 rounded-full transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>提交申请</span>
          <span className="material-symbols-outlined">send</span>
        </button>
        <p className="text-center text-[10px] text-gray-400 mt-2">点击提交即表示同意《宠物领养服务协议》</p>
      </div>
    </div>
  );
};

export default ApplyForm;
