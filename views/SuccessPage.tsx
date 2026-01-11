
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SuccessPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="relative z-[100] flex flex-col items-center justify-center min-h-screen bg-white dark:bg-[#1a170d] p-6 text-center">
            <div className="size-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 animate-bounce">
                <span className="material-symbols-outlined text-green-500 text-5xl font-bold">check_circle</span>
            </div>

            <h2 className="text-2xl font-bold mb-2">申请已提交</h2>
            <p className="text-[#9c8749] dark:text-[#cbb77d] mb-8">
                您的领养申请已成功发送给送养人，
                请耐心等待审核结果。
            </p>

            <div className="space-y-4 w-full max-w-xs">
                <button
                    onClick={() => navigate('/my-applications')}
                    className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg active:scale-[0.98] transition-transform"
                >
                    查看我的申请
                </button>

                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-300 font-bold py-4 rounded-2xl active:scale-[0.98] transition-transform"
                >
                    返回首页
                </button>
            </div>

            <div className="mt-12 p-4 bg-primary/5 rounded-2xl border border-primary/10 text-left">
                <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">info</span>
                    后续流程
                </h4>
                <ul className="text-xs space-y-2 opacity-70 leading-relaxed">
                    <li>1. 送养人将在 3 个工作日内查看您的资料</li>
                    <li>2. 审核通过后，我们将通过短信/系统消息通知您</li>
                    <li>3. 接下来可能需要进行线上沟通或线下见面</li>
                </ul>
            </div>
        </div>
    );
};

export default SuccessPage;
