
import React, { useState } from 'react';
import { 
  Dna, 
  Weight, 
  Flame, 
  Wine, 
  Cigarette, 
  Play,
  ArrowRight,
  ShieldCheck,
  Info,
  Activity,
  TrendingDown
} from 'lucide-react';
import { HealthData, PredictionResult } from '../types';
import { analyzeHealthData } from '../services/geminiService';

export const BPAnalysisForm: React.FC = () => {
  const [formData, setFormData] = useState<HealthData>({
    age: 35,
    weight: 70,
    systolic: 120,
    diastolic: 80,
    isSmoker: false,
    alcoholConsumption: 'None',
    physicalActivity: 'Moderate',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const prediction = await analyzeHealthData(formData);
      setResult(prediction);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'low': return 'text-emerald-500 bg-emerald-50 border-emerald-100';
      case 'moderate': return 'text-amber-500 bg-amber-50 border-amber-100';
      case 'high': return 'text-orange-500 bg-orange-50 border-orange-100';
      case 'critical': return 'text-red-500 bg-red-50 border-red-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl h-fit">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-red-500 p-2.5 rounded-xl">
            <Dna className="text-white w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Health Profile</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Age
              </label>
              <input 
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all bg-white text-black font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Weight (kg)
              </label>
              <input 
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: Number(e.target.value)})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all bg-white text-black font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Systolic (Upper)
              </label>
              <input 
                type="number"
                value={formData.systolic}
                onChange={(e) => setFormData({...formData, systolic: Number(e.target.value)})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all bg-white text-black font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Diastolic (Lower)
              </label>
              <input 
                type="number"
                value={formData.diastolic}
                onChange={(e) => setFormData({...formData, diastolic: Number(e.target.value)})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all bg-white text-black font-medium"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-50">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Lifestyle Factors</h3>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Cigarette className="text-slate-900" />
                <span className="text-sm font-bold text-slate-900">Cigarette Smoking</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.isSmoker}
                  onChange={(e) => setFormData({...formData, isSmoker: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
              </label>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Wine size={18} className="text-slate-900" /> Alcohol Consumption
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['None', 'Occasional', 'Regular', 'Frequent'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFormData({...formData, alcoholConsumption: level as any})}
                    className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-all ${
                      formData.alcoholConsumption === level 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                      : 'bg-white text-black border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

             <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Flame size={18} className="text-slate-900" /> Physical Activity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Low', 'Moderate', 'High'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFormData({...formData, physicalActivity: level as any})}
                    className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-all ${
                      formData.physicalActivity === level 
                      ? 'bg-red-500 text-white border-red-500 shadow-md' 
                      : 'bg-white text-black border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-100"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Play className="fill-current w-4 h-4" /> Run AI Assessment
              </>
            )}
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-6">
        {!result && !loading && (
          <div className="bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-4 h-full min-h-[400px]">
            <div className="p-4 bg-white rounded-2xl shadow-sm text-slate-300">
              <Activity size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-600">Waiting for Data</h3>
            <p className="text-slate-400 max-w-xs text-sm">Enter your details and lifestyle factors to see your AI-powered blood pressure risk assessment.</p>
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-xl flex flex-col items-center justify-center text-center space-y-6 h-full animate-pulse">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
               <div className="w-8 h-8 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800">Analyzing Your Health Pulse...</h3>
              <p className="text-slate-500 text-sm">Gemini AI is processing your specific health markers and lifestyle patterns.</p>
            </div>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-6 animate-in zoom-in-95 duration-500">
            <div className={`p-8 rounded-3xl border ${getRiskColor(result.riskCategory)} shadow-lg`}>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest opacity-80">Cardiovascular Risk</p>
                  <h3 className="text-4xl font-black">{result.riskCategory}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black uppercase tracking-widest opacity-80">Risk Score</p>
                  <h3 className="text-4xl font-black">{result.riskScore}%</h3>
                </div>
              </div>
              <div className="w-full bg-black/10 rounded-full h-3">
                <div 
                  className="h-3 rounded-full bg-current" 
                  style={{ width: `${result.riskScore}%` }}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="flex items-center gap-2 text-slate-900 font-bold mb-3">
                <Info size={18} className="text-blue-600" /> AI Analysis
              </h4>
              <p className="text-slate-700 text-sm leading-relaxed">{result.analysis}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <h4 className="flex items-center gap-2 text-emerald-900 font-bold mb-4 text-sm">
                  <ShieldCheck size={16} /> Recommended Precautions
                </h4>
                <ul className="space-y-3">
                  {result.precautions.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-emerald-800 font-medium">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <h4 className="flex items-center gap-2 text-blue-900 font-bold mb-4 text-sm">
                  <TrendingDown size={16} /> Lifestyle Changes
                </h4>
                 <ul className="space-y-3">
                  {result.recommendations.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-blue-800 font-medium">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">
              Disclaimer: This is an AI generation and does not constitute medical advice.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
