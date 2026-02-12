import React from 'react';
import { Rocket, Clock, Sparkles } from 'lucide-react';

const ComingSoon = ({ title, icon: Icon }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center">
            <div className="relative mb-8">
                {/* Background Decorative Elements */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#2A5378]/20 to-[#F17450]/20 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#F17450]/10 rounded-full flex items-center justify-center animate-bounce duration-[3000ms]">
                    <Sparkles className="text-[#F17450]" size={20} />
                </div>

                {/* Main Icon Container */}
                <div className="relative w-32 h-32 bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-2xl flex items-center justify-center">
                    {Icon ? (
                        <Icon size={64} className="text-[#2A5378] dark:text-[#F17450]" />
                    ) : (
                        <Rocket size={64} className="text-[#2A5378] dark:text-[#F17450]" />
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="max-w-md space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 border border-[#2A5378]/20 dark:border-[#F17450]/20 text-[#2A5378] dark:text-[#F17450] text-xs font-bold uppercase tracking-widest">
                    <Clock size={14} />
                    Coming Soon
                </div>

                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                    {title}
                </h1>

                <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">
                    We're working hard to bring you the best {title.toLowerCase()} experience. Stay tuned for updates!
                </p>

                <div className="pt-8">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-1 w-12 bg-gray-200 dark:bg-slate-800 rounded-full"></div>
                        <Rocket className="text-gray-300 dark:text-slate-700 animate-slight-move" size={20} />
                        <div className="h-1 w-12 bg-gray-200 dark:bg-slate-800 rounded-full"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slight-move {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }
                .animate-slight-move {
                    animation: slight-move 2s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default ComingSoon;
