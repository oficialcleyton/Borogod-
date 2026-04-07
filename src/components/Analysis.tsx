import React from 'react';
import { GoogleGenAI } from "@google/genai";
import { BrainCircuit, Sparkles, Loader2, AlertCircle, History } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { MOCK_DATA } from '../constants';
import { cn } from '../lib/utils';
import { useTranslation } from '../contexts/LanguageContext';

export default function Analysis() {
  const { t, language } = useTranslation();
  const [prompt, setPrompt] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [response, setResponse] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const analyzeData = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = "gemini-3-flash-preview";
      
      const dataContext = JSON.stringify(MOCK_DATA);
      const fullPrompt = `
        You are the Borogodó Insight Engine, a high-performance AI data analyst.
        Analyze the following dataset and answer the user's question.
        
        Dataset: ${dataContext}
        
        User Question: ${prompt}
        
        Provide a professional, data-driven response with actionable insights. 
        Use markdown for formatting. If the user asks for trends, anomalies, or forecasts, be specific.
        Respond in ${language === 'pt-BR' ? 'Portuguese' : 'English'}.
      `;

      const result = await ai.models.generateContent({
        model,
        contents: fullPrompt,
      });

      setResponse(result.text || "No response generated.");
    } catch (err: any) {
      console.error("AI Analysis Error:", err);
      setError(err.message || t('analysis.failed'));
    } finally {
      setLoading(false);
    }
  };

  const suggestedQueries = language === 'pt-BR' ? [
    "Resuma o desempenho de vendas por categoria",
    "Identifique quaisquer anomalias no conjunto de dados",
    "Preveja o crescimento para o próximo trimestre",
    "Quem são os usuários com melhor desempenho?"
  ] : [
    "Summarize sales performance by category",
    "Identify any anomalies in the dataset",
    "Forecast growth for the next quarter",
    "Who are the top performing users?"
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('analysis.title')}</h1>
        <p className="text-gray-400 mt-1">{t('analysis.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-borogodo-orange mb-2">
              <Sparkles size={20} />
              <span className="font-bold uppercase tracking-wider text-xs">{t('analysis.assistant')}</span>
            </div>
            
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t('analysis.placeholder')}
              className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-borogodo-orange/50 transition-all resize-none"
            />
            
            <button
              onClick={analyzeData}
              disabled={loading || !prompt.trim()}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all",
                loading || !prompt.trim() 
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed" 
                  : "borogodo-gradient text-white shadow-[0_0_20px_rgba(255,107,53,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  {t('analysis.analyzing')}
                </>
              ) : (
                <>
                  <BrainCircuit size={20} />
                  {t('analysis.generate')}
                </>
              )}
            </button>
          </div>

          <div className="glass p-6 rounded-3xl">
            <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
              <History size={16} className="text-gray-500" />
              {t('analysis.suggested')}
            </h4>
            <div className="space-y-2">
              {suggestedQueries.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(q)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2">
          {response ? (
            <div className="glass p-8 rounded-3xl min-h-[500px] animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl borogodo-gradient flex items-center justify-center">
                    <BrainCircuit className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">{t('analysis.report')}</h3>
                    <p className="text-xs text-gray-500">{t('analysis.generatedBy')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.print()}
                  className="text-xs font-bold text-borogodo-orange hover:underline"
                >
                  {t('analysis.savePdf')}
                </button>
              </div>
              
              <div className="prose prose-invert max-w-none prose-orange">
                <ReactMarkdown>{response}</ReactMarkdown>
              </div>
            </div>
          ) : error ? (
            <div className="glass p-8 rounded-3xl flex flex-col items-center justify-center min-h-[500px] text-center">
              <div className="w-16 h-16 rounded-full bg-red-400/10 flex items-center justify-center text-red-400 mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-red-400">{t('analysis.failed')}</h3>
              <p className="text-gray-400 mt-2 max-w-md">{error}</p>
              <button 
                onClick={analyzeData}
                className="mt-6 px-6 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
              >
                {t('common.tryAgain')}
              </button>
            </div>
          ) : (
            <div className="glass p-8 rounded-3xl flex flex-col items-center justify-center min-h-[500px] text-center border-dashed">
              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-gray-600 mb-6 border border-white/10">
                <BrainCircuit size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-500">{t('analysis.ready')}</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
                {t('analysis.readyDesc')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
