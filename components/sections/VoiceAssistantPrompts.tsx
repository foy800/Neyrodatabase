
import React from 'react';
import { VoicePrompt } from '../../types';

interface Props {
  data: VoicePrompt[];
}

const VoiceAssistantPrompts: React.FC<Props> = ({ data }) => {
  const categories = {
    support: 'Поддержка клиентов',
    sales: 'Продажи',
    consultation: 'Запись на консультацию',
    objections: 'Работа с возражениями',
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Скопировано!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {Object.entries(categories).map(([key, label]) => {
        const items = data.filter(item => item.category === key);
        if (items.length === 0) return null;

        return (
          <section key={key}>
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
              {label}
            </h2>
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="mb-4">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Сценарий</label>
                      <h3 className="text-lg font-bold text-slate-800">{item.scenario}</h3>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Текст промпта</label>
                        <p className="text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed h-32 overflow-y-auto">
                          {item.prompt}
                        </p>
                      </div>
                      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                        <label className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-2">Рекомендации</label>
                        <p className="text-sm text-slate-700 leading-relaxed italic">
                          {item.recommendations}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button 
                      onClick={() => copyToClipboard(item.prompt)}
                      className="px-5 py-2 bg-indigo-600 text-white rounded-lg font-bold text-xs hover:bg-indigo-700 transition-colors"
                    >
                      Скопировать промпт
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default VoiceAssistantPrompts;
