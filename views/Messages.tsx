
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'chat' | 'notice'>('chat');

  const chatList = [
    {
      id: '1',
      name: '王小二 (金毛领养咨询)',
      avatar: 'https://i.pravatar.cc/150?u=1',
      lastMsg: '请问波比平时对猫咪友好吗？我们家有一只猫。',
      time: '14:20',
      unread: 1,
      petThumb: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1--RB45HUvouaDNO0xTkRguona7BhtDg0kukefytC9GutdM4MaK5fIx8J8kN8R8aG-H7w5fJQEpTXKQz2ZJV4QdOxt6U8KaNxZbFufKI6T5zW3SOQvg4I7TcVZ1VE7Ki4KktzNMt5TAziyUJ14MCGlvOXWyKNdySX9-uCtUsHfa19eaBB8kosis2-X8LCgAaPz0_c7765_Pe2k_Ysp-zQHXm91gKoTCwYHAtzsQdFA1uhYYDWTw81N8N24R97ZMpYt_b2wBm_tgLw'
    },
    {
      id: '2',
      name: '志愿者李晴',
      avatar: 'https://i.pravatar.cc/150?u=2',
      lastMsg: '您的领养申请已通过初筛，请查收邮件确认。',
      time: '昨天',
      unread: 0,
      petThumb: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqEE40Js8J4y4reALb0XERSAeJYMwmOy2NPaPU5awsTK8rO4SGV2Q1tZ33ssChTy77vWIkrKUgj1OklaL3MP5myaIooRPNBjdoYriTkOvC_ZR-5yxERsQ4jDowXHQlolwQOwrcCbFLw9y2Nsm0KHrfLA6-FH1fAo3cIqxmXch2xOKWoXZKZWDsCy_y9cBEQ8R4nRrIfaWPe7HouvEKh49RyNimnBbH8A2XFF63QT6ZLVODLwJCO_AYQ3quuDGZrL67q7_v8cPlRbxY'
    },
    {
      id: '3',
      name: '社区小管家',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQcVmqsg5s7NVatbVISBOvgZWtnkTkZquAFYwFNhmvWcfdiE4lsiNz-mEAJnyFNAUn44h6NrihZPBQ6vku0mYiryqWfBR13KZh0jwk0OLLVUvBpwTqnJdR2otjBcDKmyM-RPHgaarIKufF1jSd0JvfuBYZzvX7XH5EUiNsf-uV9RTCBRb0FzerfoVpbku-fSvctGH12gQbKO3Q5_EIAKJcaOkR8PFidieNi_SpoppQNRiB0aD8A3k6SXULNyU2B2bP0-dRvr3VvD9',
      lastMsg: '欢迎加入宠归家！点击这里完善您的个人资料。',
      time: '周三',
      unread: 0
    }
  ];

  const notices = [
    { id: 'n1', title: '申请状态变更', content: '您对“奶昔”的领养申请已进入面试阶段。', time: '10:00', icon: 'check_circle', color: 'text-green-500' },
    { id: 'n2', title: '系统公告', content: '由于服务器维护，本周六凌晨2:00-4:00服务将不可用。', time: '前天', icon: 'info', color: 'text-blue-500' }
  ];

  return (
    <div className="flex flex-col h-full bg-[#fcfbf8] dark:bg-background-dark text-[#1c180d] dark:text-[#fcfbf8]">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-[#fcfbf8]/80 dark:bg-background-dark/80 backdrop-blur-xl z-20 border-b border-[#e8e2ce]/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black tracking-tight">消息中心</h2>
          <div className="flex gap-2">
            <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-500">
              <span className="material-symbols-outlined text-xl">search</span>
            </button>
            <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-500">
              <span className="material-symbols-outlined text-xl">checklist</span>
            </button>
          </div>
        </div>

        {/* Modern Segmented Control */}
        <div className="relative flex p-1.5 bg-[#f4f0e7] dark:bg-white/5 rounded-2xl w-full max-w-sm mx-auto">
          <div
            className={`absolute top-1.5 left-1.5 h-[calc(100%-12px)] w-[calc(50%-6px)] bg-white dark:bg-primary/20 rounded-xl shadow-sm transition-transform duration-300 ease-out ${activeTab === 'notice' ? 'translate-x-[100%]' : ''}`}
          />
          <button
            onClick={() => setActiveTab('chat')}
            className={`relative flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors z-10 ${activeTab === 'chat' ? 'text-primary' : 'text-[#9c8749] opacity-60'}`}
          >
            私聊消息
          </button>
          <button
            onClick={() => setActiveTab('notice')}
            className={`relative flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors z-10 ${activeTab === 'notice' ? 'text-primary' : 'text-[#9c8749] opacity-60'}`}
          >
            系统通知
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4">
        {activeTab === 'chat' ? (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {chatList.map(chat => (
              <div
                key={chat.id}
                className="flex gap-4 p-4 bg-white dark:bg-white/5 rounded-3xl border border-[#e8e2ce]/20 shadow-sm active:scale-[0.98] transition-all hover:shadow-md cursor-pointer"
              >
                <div className="relative shrink-0">
                  <div className="size-14 rounded-2xl overflow-hidden ring-2 ring-white dark:ring-gray-800 shadow-sm">
                    <img src={chat.avatar} className="w-full h-full object-cover" alt="" />
                  </div>
                  {chat.unread > 0 ? (
                    <span className="absolute -top-1.5 -right-1.5 size-6 bg-primary text-[#1c180d] text-[11px] font-black rounded-full flex items-center justify-center border-[3px] border-[#fcfbf8] dark:border-background-dark shadow-sm">
                      {chat.unread}
                    </span>
                  ) : (
                    <span className="absolute bottom-0 right-0 size-3.5 bg-green-500 rounded-full border-[3px] border-white dark:border-gray-800 shadow-sm" />
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-0.5">
                    <h4 className="font-bold text-[15px] text-[#1c180d] dark:text-white truncate">
                      {chat.name.split(' ')[0]}
                      <span className="text-[11px] font-medium opacity-40 ml-1.5">{chat.name.includes('(') ? chat.name.match(/\((.*?)\)/)?.[0] : ''}</span>
                    </h4>
                    <span className="text-[10px] font-medium opacity-40 tabular-nums">{chat.time}</span>
                  </div>
                  <p className="text-xs font-medium text-[#9c8749] dark:text-[#cbb77d] truncate pr-4 opacity-70 leading-normal">
                    {chat.lastMsg}
                  </p>
                </div>

                {chat.petThumb && (
                  <div className="size-12 rounded-xl overflow-hidden shrink-0 self-center border-2 border-[#f4f0e7] dark:border-white/10 shadow-inner">
                    <img src={chat.petThumb} className="w-full h-full object-cover grayscale-[0.2]" alt="" />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {notices.map(item => (
              <div
                key={item.id}
                className="relative p-5 bg-white dark:bg-white/5 rounded-[2rem] border border-[#e8e2ce]/30 dark:border-white/5 shadow-sm overflow-hidden"
              >
                <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${item.color.replace('text', 'bg')}`} />
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-xl flex items-center justify-center ${item.color.replace('text', 'bg').replace('-500', '-500/10')}`}>
                      <span className={`material-symbols-outlined ${item.color}`}>{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-black text-sm">{item.title}</h4>
                      <p className="text-[10px] tabular-nums opacity-40">{item.time}</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">NEW</button>
                </div>
                <p className="text-xs text-[#4e452c] dark:text-gray-300 leading-relaxed font-medium pl-1">
                  {item.content}
                </p>
                <div className="mt-4 pt-4 border-t border-dashed border-[#e8e2ce] dark:border-white/10 flex justify-end">
                  <button className="text-[11px] font-black text-primary flex items-center gap-1 group">
                    立即处理
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward_ios</span>
                  </button>
                </div>
              </div>
            ))}

            {notices.length === 0 && (
              <div className="flex flex-col items-center justify-center py-32 animate-in zoom-in duration-700">
                <div className="size-24 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-4xl opacity-20">notifications_off</span>
                </div>
                <p className="text-sm font-bold opacity-30">暂无系统通知</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Messages;
