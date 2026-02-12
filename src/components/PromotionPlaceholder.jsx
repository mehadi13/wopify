import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const PromotionPlaceholder = ({ title, description, features = [], icon: Icon = Sparkles }) => {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{description}</p>
            </div>

            <div className="bg-gradient-to-br from-[#2A5378]/5 via-[#F17450]/5 to-[#2A5378]/5 dark:from-[#F17450]/10 dark:via-[#2A5378]/10 dark:to-[#F17450]/10 border border-[#2A5378]/20 dark:border-[#F17450]/20 rounded-2xl p-10 text-center">
                <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl shadow-sm dark:shadow-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon size={28} className="text-[#2A5378] dark:text-[#F17450]" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Coming Soon</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto mb-8">
                    This feature is currently under development. Stay tuned for powerful tools to boost your sales and customer engagement.
                </p>

                {features.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto text-left">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-white dark:bg-slate-900/80 rounded-lg px-4 py-3 text-sm text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-slate-800">
                                <ArrowRight size={14} className="text-[#2A5378] dark:text-[#F17450] flex-shrink-0" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PromotionPlaceholder;