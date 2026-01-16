
import React, { useState } from 'react';
import { generateDeviceHash, generateSlug } from '../utils/fingerprint';
import { findStudentByHash, registerStudent } from '../db';

interface Props {
  onSuccess: (slug: string) => void;
}

const AccessPage: React.FC<Props> = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleActivate = async () => {
    setLoading(true);
    try {
      const hash = await generateDeviceHash();
      const existing = findStudentByHash(hash);
      
      if (existing) {
        onSuccess(existing.access_slug);
      } else {
        const slug = generateSlug();
        registerStudent(slug, hash);
        onSuccess(slug);
      }
    } catch (err) {
      console.error(err);
      alert('Ошибка при активации доступа. Попробуйте другой браузер.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-10 border border-gray-100 text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Закрытая база знаний</h1>
        <p className="text-gray-500 text-sm mb-10 leading-relaxed">
          Нажмите кнопку ниже, чтобы привязать ваше устройство и получить доступ к материалам курса. Доступ возможен только с двух устройств.
        </p>
        <button
          onClick={handleActivate}
          disabled={loading}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          {loading ? 'Активация...' : 'Активировать доступ'}
        </button>
        <div className="mt-8 pt-8 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
            Secure Fingerprint Access • No Password Required
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccessPage;
