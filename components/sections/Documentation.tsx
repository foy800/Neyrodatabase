
import React, { useState } from 'react';
import { DocNode } from '../../types';

interface Props {
  data: DocNode[];
}

const Documentation: React.FC<Props> = ({ data }) => {
  const [selectedDocId, setSelectedDocId] = useState<string>(data[0]?.id || '');
  
  const currentDoc = data.find(d => d.id === selectedDocId) || data[0];

  return (
    <div className="flex gap-8 max-w-6xl mx-auto h-full">
      <div className="w-64 shrink-0 flex flex-col space-y-1">
        <h4 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2 px-3">Навигация</h4>
        {data.map(doc => (
          <button
            key={doc.id}
            onClick={() => setSelectedDocId(doc.id)}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
              selectedDocId === doc.id
                ? 'bg-white border border-gray-200 text-indigo-600 font-bold shadow-sm'
                : 'text-gray-500 hover:text-indigo-500'
            }`}
          >
            {doc.title}
          </button>
        ))}
      </div>
      
      <div className="flex-1 bg-white p-10 rounded-2xl border border-gray-200 shadow-sm overflow-y-auto">
        <article className="prose prose-slate max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-p:text-gray-600 prose-li:text-gray-600">
           <h1 className="text-3xl font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100">{currentDoc?.title}</h1>
           <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
             {currentDoc?.content}
           </div>
        </article>
      </div>
    </div>
  );
};

export default Documentation;
