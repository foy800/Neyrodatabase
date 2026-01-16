
import React, { useState } from 'react';
import { Prompt } from '../../types';

interface Props {
  data: Prompt[];
}

const NeuroPrompts: React.FC<Props> = ({ data }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);

  const niches = [
    { id: 'all', label: 'Все' },
    { id: 'marketing', label: 'Маркетинг' },
    { id: 'sales', label: 'Продажи' },
    { id: 'online-schools', label: 'Онлайн-школы' },
    { id: 'saas', label: 'SaaS' },
    { id: 'infobiz', label: 'Инфобизнес' },
  ];

  const filtered = filter === 'all' ? data : data.filter(p => p.niche === filter);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Скопировано в буфер обмена!');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap gap-2 mb-8">
        {niches.map(n => (
          <button
            key={n.id}
            onClick={() => setFilter(n.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              filter === n.id 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-400'
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex-1">
              <span className="inline-block px-2 py-1 rounded bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase mb-3">
                {p.niche}
              </span>
              <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{p.title}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">{p.description}</p>
            </div>
            <button 
              onClick={() => setSelectedPrompt(p)}
              className="w-full mt-4 py-2 text-center bg-gray-50 text-slate-700 font-semibold text-sm rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
            >
              Открыть
            </button>
          </div>
        ))}
      </div>

      {selectedPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">{selectedPrompt.title}</h2>
              <button onClick={() => setSelectedPrompt(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8 overflow-y-auto space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Промпт</label>
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                  {selectedPrompt.content}
                </div>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                <div className="flex gap-3">
                  <div className="bg-indigo-200 p-1.5 rounded-lg h-fit text-indigo-700">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-indigo-800 mb-1">Как использовать:</h4>
                    <p className="text-sm text-indigo-700/80 leading-relaxed">{selectedPrompt.tip}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => copyToClipboard(selectedPrompt.content)}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Скопировать промпт
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NeuroPrompts;
