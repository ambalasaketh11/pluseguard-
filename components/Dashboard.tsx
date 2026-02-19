
import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Activity, 
  Calendar,
  Clock
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const dummyData = [
  { time: '08:00', sys: 120, dia: 80 },
  { time: '12:00', sys: 125, dia: 82 },
  { time: '16:00', sys: 118, dia: 78 },
  { time: '20:00', sys: 132, dia: 88 },
  { time: '24:00', sys: 122, dia: 81 },
];

const StatCard = ({ title, value, unit, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
        {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {Math.abs(trend)}%
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <div className="flex items-baseline gap-1 mt-1">
      <span className="text-2xl font-bold text-slate-800">{value}</span>
      <span className="text-slate-400 text-sm font-medium">{unit}</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Health Overview</h1>
          <p className="text-slate-500">Welcome back! Here's your heart health status today.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
          <Calendar className="text-slate-400 w-5 h-5" />
          <span className="text-sm font-semibold text-slate-700">June 12, 2024</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Avg Systolic" 
          value="124" 
          unit="mmHg" 
          trend={2.4} 
          icon={Activity} 
          color="bg-red-500" 
        />
        <StatCard 
          title="Avg Diastolic" 
          value="82" 
          unit="mmHg" 
          trend={-1.2} 
          icon={Activity} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Avg Pulse" 
          value="72" 
          unit="bpm" 
          trend={0.5} 
          icon={TrendingUp} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Daily Risk Level" 
          value="Stable" 
          unit="" 
          trend={-5} 
          icon={AlertCircle} 
          color="bg-purple-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-800">Blood Pressure Trends</h2>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> Systolic
              </span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div> Diastolic
              </span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dummyData}>
                <defs>
                  <linearGradient id="colorSys" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDia" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sys" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorSys)" />
                <Area type="monotone" dataKey="dia" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorDia)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Recent Activities</h2>
          <div className="space-y-6 flex-1">
            {[
              { label: 'Morning Measure', time: '08:15 AM', status: 'Normal', icon: Clock, color: 'text-emerald-500', bg: 'bg-emerald-50' },
              { label: 'Moderate Exercise', time: '11:00 AM', status: 'Active', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
              { label: 'Afternoon Alert', time: '03:45 PM', status: 'High BP', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${item.bg}`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.time}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${item.bg} ${item.color} uppercase`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold rounded-xl text-sm transition-colors">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};
