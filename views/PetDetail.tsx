
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { Pet, Gender } from '../types';

const PetDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [currentImg, setCurrentImg] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchPet(id);
    }
  }, [id]);

  const fetchPet = async (petId: string) => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', petId)
        .single();

      if (error) throw error;
      if (data) {
        setPet(data as Pet);
      } else {
        // Try finding in mock data if not in database
        import('../constants').then(module => {
          const mockPet = module.MOCK_PETS.find(p => p.id === petId);
          if (mockPet) setPet(mockPet);
        });
      }
    } catch (error) {
      console.error('Error fetching pet:', error);
      // Fallback for errors too
      import('../constants').then(module => {
        const mockPet = module.MOCK_PETS.find(p => p.id === petId);
        if (mockPet) setPet(mockPet);
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <p>未找到该宠物</p>
        <button onClick={() => navigate('/')} className="text-primary font-bold">返回首页</button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-[#1c180d] dark:text-[#fcfbf8] pb-24">
      {/* Top Nav Overlay */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between p-4 bg-gradient-to-b from-black/40 to-transparent">
        <button
          onClick={() => navigate(-1)}
          className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
        <div className="flex gap-2">
          <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
          <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-primary hover:bg-white/40 transition-colors">
            <span className="material-symbols-outlined material-symbols-filled">favorite</span>
          </button>
        </div>
      </div>

      {/* Hero Image Carousel */}
      <div className="relative w-full aspect-[4/5] bg-gray-200 overflow-hidden">
        <img
          src={pet.images[currentImg]}
          className="w-full h-full object-cover"
          alt={pet.name}
        />
        <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
          {pet.images.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === currentImg ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 pt-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold leading-tight">{pet.name}</h1>
          <p className="text-[#9c8749] text-sm mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">location_on</span> {pet.location}
          </p>
        </div>
        <div className="bg-primary/20 p-2 rounded-lg text-primary">
          <span className="material-symbols-outlined text-2xl material-symbols-filled">
            {pet.gender === Gender.MALE ? 'male' : 'female'}
          </span>
        </div>
      </div>

      <div className="flex gap-2 p-4 flex-wrap">
        {pet.tags.map(tag => (
          <div key={tag} className="flex h-8 items-center justify-center gap-x-2 rounded-full bg-[#f4f0e7] dark:bg-primary/10 px-4">
            <span className="material-symbols-outlined text-sm text-primary">verified_user</span>
            <p className="text-sm font-medium">{tag}</p>
          </div>
        ))}
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-3 gap-3 px-4 py-2">
        {[
          { icon: 'pets', label: '品种', value: pet.breed },
          { icon: 'event', label: '年龄', value: pet.age },
          { icon: 'monitor_weight', label: '体型', value: pet.weight }
        ].map(item => (
          <div key={item.label} className="flex flex-col items-center justify-center gap-1 p-4 rounded-2xl border border-[#e8e2ce] dark:border-[#3d3725] bg-white dark:bg-background-dark/50">
            <span className="material-symbols-outlined text-primary text-2xl">{item.icon}</span>
            <span className="text-xs opacity-60">{item.label}</span>
            <span className="text-sm font-bold">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="px-4 py-4">
        <h3 className="text-xl font-bold mb-3">我的故事</h3>
        <p className="text-[#4e452c] dark:text-gray-300 text-base leading-relaxed">{pet.story}</p>
      </div>

      {/* Requirements */}
      <div className="px-4 py-4 mb-6">
        <h3 className="text-xl font-bold mb-3">领养要求</h3>
        <ul className="space-y-3">
          {pet.requirements.map(req => (
            <li key={req} className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>check_circle</span>
              <p className="text-[#4e452c] dark:text-gray-300 text-sm leading-tight">{req}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/95 dark:bg-[#1a170d]/95 backdrop-blur-md border-t border-[#e8e2ce] dark:border-[#3d3725] px-4 py-4 flex gap-4 items-center z-50">
        <button className="flex items-center justify-center rounded-xl bg-[#f4f0e7] dark:bg-white/5 p-4 text-[#1c180d] dark:text-white shrink-0">
          <span className="material-symbols-outlined">chat_bubble</span>
          <span className="ml-2 font-bold text-sm">咨询</span>
        </button>
        <button
          onClick={() => navigate(`/apply/${pet.id}`)}
          className="flex-1 flex items-center justify-center rounded-xl bg-primary py-4 px-6 text-[#1c180d] font-bold text-base shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
        >
          <span>立即申请领养</span>
        </button>
      </div>
    </div>
  );
};

export default PetDetail;
