
import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Section, AppData, Student } from '../types';
import { getDb, findStudentBySlug, addDeviceToStudent } from '../db';
import { generateDeviceHash } from '../utils/fingerprint';
import Layout from '../components/Layout';
import NeuroPrompts from '../components/sections/NeuroPrompts';
import Documentation from '../components/sections/Documentation';
import VoiceAssistantPrompts from '../components/sections/VoiceAssistantPrompts';
import SalesEmails from '../components/sections/SalesEmails';
import ClientGeneration from '../components/sections/ClientGeneration';
import VideoLessons from '../components/sections/VideoLessons';

const CabinetPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeSection, setActiveSection] = useState<Section>('video-lessons');
  const [student, setStudent] = useState<Student | null>(null);
  const [db, setDb] = useState<AppData | null>(null);
  const [status, setStatus] = useState<'loading' | 'authorized' | 'forbidden' | 'invalid'>('loading');

  useEffect(() => {
    const checkAccess = async () => {
      if (!slug) {
        setStatus('invalid');
        return;
      }

      const currentDb = getDb();
      setDb(currentDb);
      
      const foundStudent = findStudentBySlug(slug);
      if (!foundStudent) {
        setStatus('invalid');
        return;
      }

      const hash = await generateDeviceHash();
      const isRegisteredDevice = foundStudent.device_hashes.includes(hash);

      if (isRegisteredDevice) {
        setStudent(foundStudent);
        setStatus('authorized');
      } else {
        const added = addDeviceToStudent(foundStudent.id, hash);
        if (added) {
          setStudent({...foundStudent, device_hashes: [...foundStudent.device_hashes, hash]});
          setStatus('authorized');
        } else {
          setStatus('forbidden');
        }
      }
    };

    checkAccess();
  }, [slug]);

  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div></div>;
  if (status === 'invalid') return <Navigate to="/access" />;
  if (status === 'forbidden') return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl text-center border border-red-100">
        <div className="text-red-500 mb-6"><svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg></div>
        <h1 className="text-xl font-bold text-slate-900 mb-2">Доступ ограничен</h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">Этот кабинет привязан к другим устройствам (лимит: 2).</p>
        <button onClick={() => window.location.href = '#/access'} className="text-indigo-600 font-bold text-sm">На главную</button>
      </div>
    </div>
  );

  const renderContent = () => {
    if (!db) return null;
    switch (activeSection) {
      case 'video-lessons': return <VideoLessons data={db.videos} />;
      case 'neuro-prompts': return <NeuroPrompts data={db.prompts} />;
      case 'documentation': return <Documentation data={db.docs} />;
      case 'voice-prompts': return <VoiceAssistantPrompts data={db.voicePrompts} />;
      case 'sales-emails': return <SalesEmails data={db.emails} />;
      case 'client-gen': return <ClientGeneration data={db.scripts} />;
      default: return null;
    }
  };

  return (
    <Layout activeSection={activeSection} onSectionChange={setActiveSection} userId={student?.id || 'unknown'}>
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">{renderContent()}</div>
    </Layout>
  );
};

export default CabinetPage;
