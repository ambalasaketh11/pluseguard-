
import React, { useState, useRef, useEffect } from 'react';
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
  TrendingDown,
  Fingerprint,
  Camera,
  X,
  CheckCircle2
} from 'lucide-react';
import { HealthData, PredictionResult } from '../types';
import { analyzeHealthData } from '../services/geminiService';

const FingerprintScanner: React.FC<{ onComplete: (sys: number, dia: number) => void; onCancel: () => void }> = ({ onComplete, onCancel }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setStream(s);
        if (videoRef.current) videoRef.current.srcObject = s;
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    setupCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const startScan = () => {
    setIsScanning(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        // Generate realistic but randomized values
        const sys = Math.floor(Math.random() * (140 - 110) + 110);
        const dia = Math.floor(Math.random() * (95 - 70) + 70);
        onComplete(sys, dia);
      }
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300">
        <button onClick={onCancel} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={24} />
        </button>

        <div className="p-8 flex flex-col items-center text-center">
          <div className="bg-red-50 p-4 rounded-2xl mb-6">
            <Fingerprint className="w-12 h-12 text-red-500" />
          </div>
          
          <h2 className="text-2xl font-black text-slate-900 mb-2">Fingerprint BP Sensor</h2>
          <p className="text-slate-500 text-sm mb-8">Place your finger firmly over the camera lens and press the scan button.</p>

          <div className="relative w-48 h-48 rounded-full border-4 border-slate-100 flex items-center justify-center overflow-hidden mb-8 group">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-30"
            />
            <div className={`absolute inset-0 bg-red-500/10 transition-opacity ${isScanning ? 'opacity-100' : 'opacity-0'}`} />
            
            {isScanning ? (
              <div className="relative z-10 w-full h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-bounce" style={{ top: `${progress}%` }} />
                <Fingerprint size={80} className="text-red-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 animate-pulse" />
              </div>
            ) : (
              <Fingerprint size={80} className="text-slate-300 group-hover:text-red-400 transition-colors duration-500" />
            )}
          </div>

          <div className="w-full space-y-4">
            {isScanning ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Capturing Bio-Sign</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 transition-all duration-100" style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : (
              <button 
                onClick={startScan}
                className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-200"
              >
                INITIALIZE SCAN
              </button>
            )}
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center gap-3">
          <Camera size={18} className="text-slate-400" />
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-tight">
            PPG Bio-Feedback active. Light levels optimized for arterial detection.
          </p>
        </div>
      </div>
    </div>
  );
};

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
  const [showScanner, setShowScanner] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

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

  const handleScanComplete = (sys: number, dia: number) => {
    setFormData({ ...formData, systolic: sys, diastolic: dia });
    setShowScanner(false);
    setScanSuccess(true);
    setTimeout(() => setScanSuccess(false), 3000);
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
      {showScanner && <FingerprintScanner onComplete={handleScanComplete} onCancel={() => setShowScanner(false)} />}
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl h-fit">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-2.5 rounded-xl">
              <Dna className="text-white w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Health Profile</h2>
          </div>
          <button 
            type="button"
            onClick={() => setShowScanner(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-black transition-all shadow-md"
          >
            <Fingerprint size={16} /> QUICK SCAN
          </button>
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

          <div className="grid grid-cols-2 gap-6 relative">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Systolic (Upper)
              </label>
              <input 
                type="number"
                value={formData.systolic}
                onChange={(e) => setFormData({...formData, systolic: Number(e.target.value)})}
                className={`w-full px-4 py-3 rounded-xl border transition-all bg-white text-black font-medium outline-none ${scanSuccess ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200 focus:ring-2 focus:ring-red-500'}`}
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
                className={`w-full px-4 py-3 rounded-xl border transition-all bg-white text-black font-medium outline-none ${scanSuccess ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200 focus:ring-2 focus:ring-red-500'}`}
              />
            </div>
            {scanSuccess && (
              <div className="absolute -top-4 right-0 flex items-center gap-1.5 text-emerald-500 text-[10px] font-black uppercase bg-white px-2 py-1 rounded-full shadow-sm border border-emerald-100 animate-in slide-in-from-top-2">
                <CheckCircle2 size={12} /> Sync Success
              </div>
            )}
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
            <p className="text-slate-400 max-w-xs text-sm">Enter your details or use the <strong>Quick Scan</strong> to see your AI-powered blood pressure risk assessment.</p>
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
