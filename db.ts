
import { AppData, Student } from './types';

const DB_KEY = 'expert_kb_data';

const DEFAULT_DATA: AppData = {
  videos: [
    {
      id: 'v1',
      title: 'Вводный урок: Как работать с базой',
      description: 'В этом видео мы разберем основные принципы использования промптов.',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    }
  ],
  prompts: [
    {
      id: 'p1',
      title: 'Идеальный оффер для вебинара',
      description: 'Создает структуру продающего оффера для онлайн-курсов',
      content: 'Напиши структуру продающего оффера для курса по [НИША]...',
      niche: 'online-schools',
      tip: 'Используйте этот промпт после блока с контентом вебинара.'
    }
  ],
  docs: [
    {
      id: 'd1',
      title: 'Введение',
      content: '# Добро пожаловать\n\nЭто закрытая база знаний для профессионалов.'
    }
  ],
  voicePrompts: [],
  emails: [],
  scripts: [],
  students: []
};

export const getDb = (): AppData => {
  const data = localStorage.getItem(DB_KEY);
  if (!data) {
    localStorage.setItem(DB_KEY, JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
  return JSON.parse(data);
};

export const saveDb = (data: AppData) => {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
};

export const findStudentBySlug = (slug: string): Student | undefined => {
  const db = getDb();
  return db.students.find(s => s.access_slug === slug);
};

export const findStudentByHash = (hash: string): Student | undefined => {
  const db = getDb();
  return db.students.find(s => s.device_hashes.includes(hash));
};

export const registerStudent = (slug: string, hash: string): Student => {
  const db = getDb();
  const newStudent: Student = {
    id: `u-${Math.random().toString(36).substr(2, 6)}`,
    access_slug: slug,
    device_hashes: [hash],
    created_at: new Date().toISOString()
  };
  db.students.push(newStudent);
  saveDb(db);
  return newStudent;
};

export const addDeviceToStudent = (studentId: string, hash: string): boolean => {
  const db = getDb();
  const student = db.students.find(s => s.id === studentId);
  if (student && student.device_hashes.length < 2) {
    student.device_hashes.push(hash);
    saveDb(db);
    return true;
  }
  return false;
};

export const resetStudentDevices = (studentId: string) => {
  const db = getDb();
  const student = db.students.find(s => s.id === studentId);
  if (student) {
    student.device_hashes = [];
    saveDb(db);
  }
};
