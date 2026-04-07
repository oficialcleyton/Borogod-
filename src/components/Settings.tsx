import React from 'react';
import { Shield, Bell, Palette, Save, Loader2, RefreshCw, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from '../contexts/LanguageContext';

interface SettingsProps {
  privacyMode: boolean;
  setPrivacyMode: (mode: boolean) => void;
  remoteConfig: any;
  onRefreshConfig: () => void;
}

export default function Settings({ privacyMode, setPrivacyMode, remoteConfig, onRefreshConfig }: SettingsProps) {
  const { t, language, setLanguage } = useTranslation();
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('settings.title')}</h1>
        <p className="text-gray-400 mt-1">{t('settings.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Privacy Section */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-borogodo-orange mb-4">
            <Shield size={24} />
            <h3 className="text-xl font-bold">{t('settings.privacy')}</h3>
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
            <div>
              <p className="font-medium">{t('settings.privacyMode')}</p>
              <p className="text-xs text-gray-500">{t('settings.privacyDesc')}</p>
            </div>
            <button
              onClick={() => setPrivacyMode(!privacyMode)}
              className={cn(
                "w-12 h-6 rounded-full transition-all relative",
                privacyMode ? "bg-borogodo-orange" : "bg-gray-700"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                privacyMode ? "left-7" : "left-1"
              )} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
            <div>
              <p className="font-medium">{t('settings.encryption')}</p>
              <p className="text-xs text-gray-500">{t('settings.encryptionDesc')}</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-borogodo-orange relative">
              <div className="absolute top-1 left-7 w-4 h-4 rounded-full bg-white" />
            </button>
          </div>
        </div>

        {/* Language Section */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-green-400 mb-4">
            <Globe size={24} />
            <h3 className="text-xl font-bold">{t('settings.language')}</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'en', label: 'English' },
              { id: 'pt-BR', label: 'Português' },
            ].map(lang => (
              <button 
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={cn(
                  "p-4 rounded-2xl border text-xs font-bold transition-all",
                  language === lang.id ? "bg-green-400/20 border-green-400 text-green-400" : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                )}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Remote Config Section */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 text-purple-400">
              <RefreshCw size={24} />
              <h3 className="text-xl font-bold">{t('settings.remoteConfig')}</h3>
            </div>
            <button 
              onClick={onRefreshConfig}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <RefreshCw size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">{t('settings.theme')}</p>
              <p className="font-mono text-sm text-purple-400">{remoteConfig?.theme || 'Default Dark'}</p>
            </div>
            
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">{t('settings.features')}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.entries(remoteConfig?.features || {}).map(([key, val]: [string, any]) => (
                  <span key={key} className={cn(
                    "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                    val ? "bg-green-400/10 text-green-400 border border-green-400/20" : "bg-gray-400/10 text-gray-400 border border-gray-400/20"
                  )}>
                    {key}: {val ? 'ON' : 'OFF'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-blue-400 mb-4">
            <Bell size={24} />
            <h3 className="text-xl font-bold">{t('settings.notifications')}</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('settings.emailReports')}</span>
              <input type="checkbox" defaultChecked className="accent-borogodo-orange" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('settings.aiAlerts')}</span>
              <input type="checkbox" defaultChecked className="accent-borogodo-orange" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('settings.securityWarnings')}</span>
              <input type="checkbox" defaultChecked className="accent-borogodo-orange" />
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 text-amber-400 mb-4">
            <Palette size={24} />
            <h3 className="text-xl font-bold">{t('settings.appearance')}</h3>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {['Minimal', 'Glass', 'Neumorph'].map(style => (
              <button 
                key={style}
                className={cn(
                  "p-4 rounded-2xl border text-xs font-bold transition-all",
                  style === 'Glass' ? "bg-borogodo-orange/20 border-borogodo-orange text-borogodo-orange" : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                )}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-8">
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-4 borogodo-gradient rounded-2xl font-bold text-white shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : success ? (
            <>
              <Save size={20} />
              {t('common.saved')}
            </>
          ) : (
            <>
              <Save size={20} />
              {t('common.save')}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
