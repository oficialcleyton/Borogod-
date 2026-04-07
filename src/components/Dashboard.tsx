import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Shield, Download, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { MOCK_DATA, CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import { useTranslation } from '../contexts/LanguageContext';

interface DashboardProps {
  privacyMode: boolean;
}

export default function Dashboard({ privacyMode }: DashboardProps) {
  const { t, language } = useTranslation();
  const [filter, setFilter] = React.useState('All');
  
  const filteredData = filter === 'All' 
    ? MOCK_DATA 
    : MOCK_DATA.filter(d => d.category === filter);

  const stats = [
    { label: t('dashboard.revenue'), value: `$${filteredData.reduce((acc, d) => acc + d.value, 0).toLocaleString()}`, icon: DollarSign, color: 'text-green-400' },
    { label: t('dashboard.users'), value: filteredData.length.toString(), icon: Users, color: 'text-blue-400' },
    { label: t('dashboard.growth'), value: '+12.5%', icon: TrendingUp, color: 'text-borogodo-orange' },
    { label: t('dashboard.health'), value: '99.9%', icon: Activity, color: 'text-purple-400' },
  ];

  const maskEmail = (email: string) => {
    if (!privacyMode) return email;
    const [name, domain] = email.split('@');
    return `${name[0]}***@${domain}`;
  };

  const maskName = (name: string) => {
    if (!privacyMode) return name;
    return name.split(' ').map(n => n[0] + '***').join(' ');
  };

  const onExport = () => {
    const headers = ['ID', 'Timestamp', 'Category', 'Value', 'User', 'Email', 'Status'];
    const rows = filteredData.map(d => [
      d.id, d.timestamp, d.category, d.value, d.user, d.email, d.status
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `borogodo_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h1>
          <p className="text-gray-400 mt-1">{t('dashboard.subtitle')}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
            <button 
              onClick={() => setFilter('All')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                filter === 'All' ? "bg-borogodo-orange text-white shadow-lg" : "text-gray-400 hover:text-white"
              )}
            >
              {t('common.all')}
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  filter === cat ? "bg-borogodo-orange text-white shadow-lg" : "text-gray-400 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <button 
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all"
          >
            <Download size={16} />
            {t('common.export')}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-borogodo-orange/10 transition-all duration-500" />
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                <stat.icon size={24} />
              </div>
            </div>
            <p className="text-sm font-medium text-gray-400">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">{t('dashboard.trends')}</h3>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <div className="w-3 h-3 rounded-full bg-borogodo-orange" />
              {t('dashboard.performance')}
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="timestamp" 
                  stroke="#ffffff40" 
                  fontSize={12} 
                  tickFormatter={(val) => new Date(val).toLocaleDateString(language === 'pt-BR' ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'short' })}
                />
                <YAxis stroke="#ffffff40" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1D23', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#FF6B35' }}
                />
                <Area type="monotone" dataKey="value" stroke="#FF6B35" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-8">{t('dashboard.distribution')}</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORIES.map(cat => ({ name: cat, value: MOCK_DATA.filter(d => d.category === cat).length }))}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#FF6B35" />
                  <Cell fill="#F7C59F" />
                  <Cell fill="#4a4a4a" />
                  <Cell fill="#2a2a2a" />
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1D23', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {CATEGORIES.map((cat, i) => (
              <div key={cat} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", i === 0 ? "bg-borogodo-orange" : i === 1 ? "bg-borogodo-amber" : "bg-gray-600")} />
                  <span className="text-gray-400">{cat}</span>
                </div>
                <span className="font-medium">{MOCK_DATA.filter(d => d.category === cat).length} {language === 'pt-BR' ? 'registros' : 'records'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-xl font-bold">{t('dashboard.transactions')}</h3>
          {privacyMode && (
            <div className="flex items-center gap-2 text-xs font-medium text-borogodo-orange bg-borogodo-orange/10 px-3 py-1 rounded-full border border-borogodo-orange/20">
              <Shield size={12} />
              {t('dashboard.privacyActive')}
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-xs font-bold uppercase tracking-wider text-gray-500">
                <th className="px-6 py-4">{language === 'pt-BR' ? 'Usuário' : 'User'}</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">{language === 'pt-BR' ? 'Categoria' : 'Category'}</th>
                <th className="px-6 py-4">{language === 'pt-BR' ? 'Valor' : 'Value'}</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredData.map((record) => (
                <tr key={record.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-borogodo-orange/20 flex items-center justify-center text-borogodo-orange font-bold text-xs">
                        {record.user[0]}
                      </div>
                      <span className="font-medium">{maskName(record.user)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-mono text-sm">
                    {maskEmail(record.email)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
                      {record.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold">
                    ${record.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      record.status === 'active' ? "bg-green-400/10 text-green-400 border border-green-400/20" :
                      record.status === 'pending' ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" :
                      "bg-gray-400/10 text-gray-400 border border-gray-400/20"
                    )}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
