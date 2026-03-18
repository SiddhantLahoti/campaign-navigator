import React from 'react';
import AdChart from '../components/AdChart';
import { Target, TrendingDown, Lightbulb, ArrowLeft } from 'lucide-react';

const Dashboard = ({ result, onReset }) => {
    const { insights, data } = result;

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button onClick={onReset} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors">
                <ArrowLeft size={18} /> Back to Upload
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Star Campaign Card */}
                <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
                    <div className="flex items-center gap-2 text-green-600 mb-4">
                        <Target size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Star Performer</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{insights.star_campaign}</h3>
                    <p className="text-sm text-slate-500 mt-2">Highest efficiency detected by AI.</p>
                </div>

                {/* Money Pit Card */}
                <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
                    <div className="flex items-center gap-2 text-red-500 mb-4">
                        <TrendingDown size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Money Pit</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{insights.money_pit}</h3>
                    <p className="text-sm text-slate-500 mt-2">Sub-optimal ROI. Consider pausing.</p>
                </div>

                {/* Budget Advice */}
                <div className="p-6 bg-blue-600 text-white rounded-3xl shadow-lg shadow-blue-200">
                    <div className="flex items-center gap-2 mb-4 opacity-80">
                        <Lightbulb size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">AI Strategy</span>
                    </div>
                    <p className="font-medium text-lg leading-snug">{insights.budget_advice}</p>
                </div>
            </div>

            {/* Analytics Chart */}
            <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h3 className="text-lg font-bold text-slate-800">Visual Performance Review</h3>
                <AdChart data={data} />
            </div>

            {/* Summary Report */}
            <div className="p-8 bg-slate-900 text-slate-300 rounded-3xl">
                <h3 className="text-white font-bold mb-4">Executive Summary</h3>
                <p className="leading-relaxed">{insights.summary_report}</p>
            </div>
        </div>
    );
};

export default Dashboard;