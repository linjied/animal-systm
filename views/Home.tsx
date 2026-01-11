
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { Pet, Gender } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'all' | 'cat' | 'dog' | 'rabbit'>('all');
  const [search, setSearch] = useState('');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pets')
        .select('*');

      if (error) throw error;
      if (data && data.length > 0) {
        setPets(data as Pet[]);
      } else {
        // Fallback to mock data if database is empty
        import('../constants').then(module => {
          setPets(module.MOCK_PETS);
        });
      }
    } catch (error) {
      console.error('Error fetching pets:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: '全部', icon: 'pets' },
    { id: 'cat', name: '猫咪', icon: 'pets' },
    { id: 'dog', name: '狗狗', icon: 'cruelty_free' },
    { id: 'rabbit', name: '兔子', icon: 'pets' },
  ];

  const filteredPets = pets.filter(pet => {
    const matchesCategory = activeCategory === 'all' || pet.category === activeCategory;
    const matchesSearch = pet.name.includes(search) || (pet.breed && pet.breed.includes(search));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-4">
      <header className="flex items-center px-4 pt-6 pb-2 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-20">
        <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full bg-primary/10">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOtvQip1jY9qBMCaYuDmoXwA-Ekhvr6o9_HDc7sjwB3ZzLfY7Jo-Ni78gTYFq9lIRVbb_LFYF2aWrLd0XOYG9k948VfBnhmiYsEBG6P2uAgYLQAP2GFICWge24KeJQ5dTm5GRQS3t7nAdYc_U7sy_GiNg8kxA_70IWjfAXzQujaDMhAN6kZptAVZa4M-8yf36S7lkdaDG9tDyHV5q2keGhNlX5DZmEecaPQtBnSnGTBW3xtm6LScPZY8p-Qp3DvDnfBaIBvmWfIy1V"
            className="w-full h-full object-cover"
            alt="User avatar"
          />
        </div>
        <h2 className="text-[#1c180d] dark:text-[#fcfbf8] text-lg font-bold leading-tight tracking-tight flex-1 text-center">发现萌宠</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-full h-10 w-10 bg-white dark:bg-[#322d1a] shadow-sm text-[#1c180d] dark:text-[#fcfbf8]">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>notifications</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-3">
        <label className="flex flex-col min-w-40 h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-[#f4f0e7] dark:bg-[#322d1a] transition-all focus-within:ring-2 focus-within:ring-primary/50">
            <div className="text-[#9c8749] dark:text-[#cbb77d] flex items-center justify-center pl-4">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 h-full placeholder:text-[#9c8749] dark:placeholder:text-[#cbb77d] px-4 pl-2 text-base font-normal"
              placeholder="搜索宠物品种或地区"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </label>
      </div>

      <div className="flex gap-3 px-4 py-2 overflow-x-auto hide-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 shadow-sm border transition-all ${activeCategory === cat.id
              ? 'bg-primary text-white border-transparent shadow-md'
              : 'bg-white dark:bg-[#322d1a] border-[#f4f0e7] dark:border-[#423d2a] text-[#1c180d] dark:text-[#fcfbf8]'
              }`}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{cat.icon}</span>
            <p className="text-sm font-bold">{cat.name}</p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <h3 className="text-[#1c180d] dark:text-[#fcfbf8] text-xl font-bold leading-tight">待领养的毛孩子</h3>
        <button className="text-primary text-sm font-semibold">查看更多</button>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {filteredPets.map((pet) => (
          <div
            key={pet.id}
            className="flex flex-col gap-3 group cursor-pointer"
            onClick={() => navigate(`/pet/${pet.id}`)}
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl shadow-sm transition-transform group-active:scale-[0.98]">
              <img src={pet.image} className="absolute inset-0 w-full h-full object-cover" alt={pet.name} />
              <div className="absolute top-2 right-2 bg-black/20 backdrop-blur-md rounded-full p-1.5 flex items-center justify-center">
                <span className="material-symbols-outlined text-white" style={{ fontSize: '18px' }}>favorite</span>
              </div>
            </div>
            <div className="px-1">
              <div className="flex justify-between items-center">
                <p className="text-[#1c180d] dark:text-[#fcfbf8] text-base font-bold">{pet.name}</p>
                <span
                  className={`material-symbols-outlined material-symbols-filled ${pet.gender === Gender.MALE ? 'text-blue-400' : 'text-pink-400'}`}
                  style={{ fontSize: '16px' }}
                >
                  {pet.gender === Gender.MALE ? 'male' : 'female'}
                </span>
              </div>
              <p className="text-[#9c8749] dark:text-[#cbb77d] text-xs font-medium mt-1">
                {pet.age} · {pet.distance}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
