
export type Section = 'video-lessons' | 'neuro-prompts' | 'documentation' | 'voice-prompts' | 'sales-emails' | 'client-gen';

export interface VideoLesson {
  id: string;
  title: string;
  description: string;
  embedCode: string; // HTML iframe code from YouTube/VK/etc.
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  niche: 'marketing' | 'sales' | 'online-schools' | 'saas' | 'infobiz';
  tip: string;
}

export interface DocNode {
  id: string;
  title: string;
  content: string;
}

export interface VoicePrompt {
  id: string;
  category: 'support' | 'sales' | 'consultation' | 'objections';
  scenario: string;
  prompt: string;
  recommendations: string;
}

export interface SalesEmail {
  id: string;
  type: 'cold' | 'warm-up' | 'closing' | 'reactivation';
  subject: string;
  body: string;
  comments: string;
}

export interface SalesScript {
  id: string;
  stage: 'first-contact' | 'needs' | 'presentation' | 'closing';
  steps: {
    manager: string;
    clientExpected: string;
  }[];
}

export interface Student {
  id: string;
  access_slug: string;
  device_hashes: string[]; 
  created_at: string;
}

export interface AppData {
  videos: VideoLesson[];
  prompts: Prompt[];
  docs: DocNode[];
  voicePrompts: VoicePrompt[];
  emails: SalesEmail[];
  scripts: SalesScript[];
  students: Student[];
}
