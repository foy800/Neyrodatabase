
import React from 'react';
import { SalesEmail } from '../../types';

interface Props {
  data: SalesEmail[];
}

const SalesEmails: React.FC<Props> = ({ data }) => {
  const types = {
    cold: 'Холодные письма',
    'warm-up': 'Прогрев',
    closing: 'Дожим',
    reactivation: 'Реактивация',
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Шаблон скопирован!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {Object.entries(types).map(([key, label]) => {
        const items = data.filter(e => e.type === key);
        if (items.length === 0) return null;

        return (
          <section key={key}>
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">
              <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">{label}</h2>
              <div className="space-y-8">
                {items.map(email => (
                  <div key={email.id} className="group">
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 group-hover:border-indigo-200 transition-all">
                      <div className="mb-4">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase mb-1 block">Тема письма</span>
                        <h3 className="text-lg font-bold text-slate-800">{email.subject}</h3>
                      </div>
                      <div className="mb-6">
                        <span className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">Тело письма</span>
                        <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed bg-white p-4 rounded-xl border border-gray-100 shadow-inner">
                          {email.body}
                        </div>
                      </div>
                      <div className="flex items-start gap-3 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                        <div className="text-indigo-500 shrink-0 mt-0.5">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-indigo-800 leading-normal">
                            <span className="font-bold">Комментарий для адаптации: </span>
                            {email.comments}
                          </p>
                        </div>
                      </div>
                      <div className="mt-6 flex justify-end">
                        <button 
                          onClick={() => copyToClipboard(`Тема: ${email.subject}\n\n${email.body}`)}
                          className="px-6 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200"
                        >
                          Копировать шаблон
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default SalesEmails;
