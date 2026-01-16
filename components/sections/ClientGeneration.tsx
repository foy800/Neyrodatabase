
import React from 'react';
import { SalesScript } from '../../types';

interface Props {
  data: SalesScript[];
}

const ClientGeneration: React.FC<Props> = ({ data }) => {
  const stages = {
    'first-contact': 'Первый контакт',
    needs: 'Выявление потребностей',
    presentation: 'Презентация продукта',
    closing: 'Закрытие на сделку',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {Object.entries(stages).map(([key, label]) => {
        const scripts = data.filter(s => s.stage === key);
        if (scripts.length === 0) return null;

        return (
          <section key={key}>
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">{label}</h2>
            <div className="space-y-6">
              {scripts.map(script => (
                <div key={script.id} className="space-y-4">
                  {script.steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                      {/* Manager Bubble */}
                      <div className="flex gap-4 self-start max-w-[85%]">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-md">
                          <span className="text-[10px] text-white font-bold">M</span>
                        </div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm">
                          <p className="text-sm text-slate-800 font-medium leading-relaxed">{step.manager}</p>
                        </div>
                      </div>
                      {/* Client Bubble */}
                      <div className="flex gap-4 self-end flex-row-reverse max-w-[85%]">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                          <span className="text-[10px] text-gray-500 font-bold">C</span>
                        </div>
                        <div className="bg-gray-100 p-4 rounded-2xl rounded-tr-none text-right">
                          <p className="text-sm text-gray-500 italic leading-relaxed">{step.clientExpected}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default ClientGeneration;
