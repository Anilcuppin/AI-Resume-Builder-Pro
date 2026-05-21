import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  plan?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  updateUser: (updates: Partial<User>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        localStorage.setItem('token', token);
        set({ user, token, isAuthenticated: true });
      },
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// ─── Resume Store ─────────────────────────────────────────────────────────────
interface ResumeContent {
  personal: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    website: string;
    jobTitle: string;
    photo?: string; // base64 data URL
  };
  summary: string;
  experience: Array<{
    _id?: string;
    company: string;
    role: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    bullets: string[];
  }>;
  education: Array<{
    _id?: string;
    institution: string;
    degree: string;
    field: string;
    startYear: string;
    endYear: string;
    gpa: string;
  }>;
  skills: {
    technical: string[];
    soft: string[];
    tools: string[];
  };
  projects: Array<{
    _id?: string;
    name: string;
    description: string;
    tech: string[];
    link: string;
    github: string;
  }>;
  certifications: Array<{
    _id?: string;
    name: string;
    issuer: string;
    year: string;
    link: string;
  }>;
}

interface Resume {
  _id: string;
  title: string;
  template: 'modern' | 'ats' | 'creative' | 'corporate' | 'minimal' | 'executive' | 'techdark';
  atsScore: number;
  content: ResumeContent;
  jobTarget?: string;
  isPublic?: boolean;
  shareToken?: string;
  updatedAt?: string;
  createdAt?: string;
}

interface ResumeStore {
  resumes: Resume[];
  currentResume: Resume | null;
  isLoading: boolean;
  isSaving: boolean;
  setResumes: (resumes: Resume[]) => void;
  setCurrentResume: (resume: Resume | null) => void;
  updateCurrentResume: (updates: Partial<Resume>) => void;
  updateContent: (section: keyof ResumeContent, data: unknown) => void;
  addResume: (resume: Resume) => void;
  removeResume: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
}

const defaultContent: ResumeContent = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    jobTitle: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: { technical: [], soft: [], tools: [] },
  projects: [],
  certifications: [],
};

export const useResumeStore = create<ResumeStore>((set) => ({
  resumes: [],
  currentResume: null,
  isLoading: false,
  isSaving: false,
  setResumes: (resumes) => set({ resumes }),
  setCurrentResume: (resume) => set({ currentResume: resume }),
  updateCurrentResume: (updates) =>
    set((state) => ({
      currentResume: state.currentResume
        ? { ...state.currentResume, ...updates }
        : null,
    })),
  updateContent: (section, data) =>
    set((state) => {
      if (!state.currentResume) return state;
      return {
        currentResume: {
          ...state.currentResume,
          content: {
            ...(state.currentResume.content || defaultContent),
            [section]: data,
          },
        },
      };
    }),
  addResume: (resume) =>
    set((state) => ({ resumes: [resume, ...state.resumes] })),
  removeResume: (id) =>
    set((state) => ({ resumes: state.resumes.filter((r) => r._id !== id) })),
  setLoading: (isLoading) => set({ isLoading }),
  setSaving: (isSaving) => set({ isSaving }),
}));

export type { Resume, ResumeContent, User };
