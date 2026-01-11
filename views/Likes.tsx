
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PETS } from '../constants';
import { Gender } from '../types';

const Likes: React.FC = () => {
  const navigate = useNavigate();
  // 模拟收藏的数据（取前两只）
  const likedPets = MOCK_PETS.slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f7f2] dark:bg-background-dark text-[#1c180d] dark:text-[#fcfbf8]">
      <header className="px-4 pt-6 pb-2 sticky top-0 bg-[#f8f7f2]/80 dark:bg-background-dark/80 backdrop-blur-md z-20">
        <h2 className="text-2xl font-black">我的关注</h2>
        <p className="text-[#9c8749] text-xs font-medium mt-1">您收藏的这些毛孩子正在寻找家</p>
      </header>

      <main className="p-4 grid grid-cols-2 gap-4">
        {likedPets.map((pet) => (
          <div 
            key={pet.id} 
            className="flex flex-col gap-3 group cursor-pointer"
            onClick={() => navigate(`/pet/${pet.id}`)}
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl shadow-sm transition-transform group-active:scale-[0.98]">
              <img src={pet.image} className="absolute inset-0 w-full h-full object-cover" alt={pet.name} />
              <div className="absolute top-2 right-2 bg-primary backdrop-blur-md rounded-full p-1.5 flex items-center justify-center">
                <span className="material-symbols-outlined text-white material-symbols-filled" style={{ fontSize: '18px' }}>favorite</span>
              </div>
            </div>
            <div className="px-1">
              <div className="flex justify-between items-center">
                <p className="text-[#1c180d] dark:text-[#fcfbf8] text-base font-bold">{pet.name}</p>
                <span className={`material-symbols-outlined material-symbols-filled ${pet.gender === Gender.MALE ? 'text-blue-400' : 'text-pink-400'}`} style={{ fontSize: '16px' }}>
                  {pet.gender === Gender.MALE ? 'male' : 'female'}
                </span>
              </div>
              <p className="text-[#9c8749] dark:text-[#cbb77d] text-xs font-medium mt-1">
                {pet.breed} · {pet.age}
              </p>
            </div>
          </div>
        ))}

        {likedPets.length === 0 && (
          <div className="col-span-2 flex flex-col items-center justify-center py-20 opacity-30">
            <span className="material-symbols-outlined text-6xl mb-4">favorite_border</span>
            <p className="text-sm font-bold">暂无关注宠物</p>
            <button onClick={() => navigate('/')} className="mt-4 text-primary font-bold underline">去看看</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Likes;
