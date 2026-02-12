import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const PromotionPlaceholder = ({ title, description, features = [], icon: Icon = Sparkles }) => {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                <p className="text-slate-500 text-sm mt-1">{description}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border border-blue-100 rounded-2xl p-10 text-center">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                    <Icon size={28} className="text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Coming Soon</h2>
                <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">
                    This feature is currently under development. Stay tuned for powerful tools to boost your sales and customer engagement.
                </p>

                {features.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto text-left">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-white/70 rounded-lg px-4 py-3 text-sm text-slate-700">
                                <ArrowRight size={14} className="text-blue-500 flex-shrink-0" />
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
