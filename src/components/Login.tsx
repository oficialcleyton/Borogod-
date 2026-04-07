import React from 'react';
import { LogIn, Shield, BrainCircuit, Zap, Loader2 } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

interface LoginProps {
  onLogin: () => void;
  loading: boolean;
}

export default function Login({ onLogin, loading }: LoginProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-borogodo-orange/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-borogodo-amber/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="glass p-12 rounded-[40px] max-w-md w-full text-center space-y-8 relative">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-3xl borogodo-gradient flex items-center justify-center shadow-[0_0_40px_rgba(255,107,53,0.4)]">
            <BrainCircuit className="text-white" size={40} />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-gradient">{t('login.title')}</h1>
          <p className="text-gray-400 font-medium">{t('login.subtitle')}</p>
        </div>

        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="p-2 rounded-xl bg-borogodo-orange/10 text-borogodo-orange">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">{t('login.realtime')}</p>
              <p className="text-xs text-gray-500">{t('login.realtimeDesc')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="p-2 rounded-xl bg-blue-400/10 text-blue-400">
              <Shield size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">{t('login.secure')}</p>
              <p className="text-xs text-gray-500">{t('login.secureDesc')}</p>
            </div>
          </div>
        </div>

        <button
          onClick={onLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-5 borogodo-gradient rounded-2xl font-bold text-white shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all group"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <>
              <LogIn size={24} className="group-hover:translate-x-1 transition-transform" />
              {t('login.signIn')}
            </>
          )}
        </button>

        <p className="text-xs text-gray-600">
          {t('login.terms')}
        </p>
      </div>
    </div>
  );
}
