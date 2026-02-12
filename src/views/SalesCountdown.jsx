import React from 'react';

const SalesCountdown = () => {
    return (
        <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                <span className="text-2xl font-bold">⏱️</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Sales Countdown Timer</h1>
            <p className="text-slate-500 max-w-md">
                Create urgency and increase conversions by adding a countdown timer to your product pages. This feature is coming soon!
            </p>
            <button className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
                Notify Me
            </button>
        </div>
    );
};

export default SalesCountdown;
