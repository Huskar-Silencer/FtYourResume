import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  BasicInfo,
  CustomItem,
  Education,
  Experience,
  GlobalSettings,
  MenuSection,
  Project,
  ResumeData,
  TemplateId,
} from '../types/resume';
import { getDefaultSectionIcon } from '../types/resume';
import { createBlankResume, createSampleResume } from '../config/initialResumeData';
import { generateId } from '../utils/uuid';
import { useLanguageStore } from './useLanguageStore';
import type { Lang } from './useLanguageStore';

interface ResumeStore {
  resumes: Record<string, ResumeData>;
  activeResumeId: string;

  createResume: (templateId?: TemplateId, lang?: Lang) => string;
  duplicateResume: (id: string) => void;
  deleteResume: (id: string) => void;
  setActiveResume: (id: string) => void;
  importResume: (resume: ResumeData) => string;

  history: Record<string, ResumeData[]>;
  future: Record<string, ResumeData[]>;
  undo: () => void;
  redo: () => void;

  updateResume: (data: Partial<ResumeData>) => void;
  updateTitle: (title: string) => void;
  updateBasicInfo: (data: Partial<BasicInfo>) => void;
  setActiveSection: (sectionId: string) => void;

  addEducation: () => void;
  updateEducation: (education: Education) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (list: Education[]) => void;

  addExperience: () => void;
  updateExperience: (experience: Experience) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (list: Experience[]) => void;

  addProject: () => void;
  updateProject: (project: Project) => void;
  removeProject: (id: string) => void;
  reorderProjects: (list: Project[]) => void;

  setSkills: (skills: string) => void;
  setSelfEvaluation: (content: string) => void;

  updateGlobalSettings: (settings: Partial<GlobalSettings>) => void;

  toggleSectionVisibility: (sectionId: string) => void;
  reorderSections: (list: MenuSection[]) => void;
  addCustomSection: () => void;
  removeCustomSection: (sectionId: string) => void;
  renameSection: (sectionId: string, title: string) => void;

  addCustomItem: (sectionId: string) => void;
  updateCustomItem: (sectionId: string, itemId: string, updates: Partial<CustomItem>) => void;
  removeCustomItem: (sectionId: string, itemId: string) => void;
  reorderCustomItems: (sectionId: string, items: CustomItem[]) => void;

  resetSample: () => void;
  clearAll: () => void;
}

const newEducation = (): Education => ({
  id: generateId('edu-'),
  school: '',
  major: '',
  degree: '',
  startDate: '',
  endDate: '',
  description: '',
  visible: true,
});

const newExperience = (): Experience => ({
  id: generateId('exp-'),
  company: '',
  position: '',
  date: '',
  details: '',
  visible: true,
});

const newProject = (): Project => ({
  id: generateId('prj-'),
  name: '',
  role: '',
  date: '',
  link: '',
  description: '',
  visible: true,
});

const newCustomItem = (): CustomItem => ({
  id: generateId('item-'),
  title: '',
  subtitle: '',
  date: '',
  description: '',
});

const touch = (resume: ResumeData): ResumeData => ({
  ...resume,
  updatedAt: new Date().toISOString(),
});

interface State {
  resumes: Record<string, ResumeData>;
  activeResumeId: string;
  history: Record<string, ResumeData[]>;
  future: Record<string, ResumeData[]>;
}

const lastPushTime: Record<string, number> = {};
const HISTORY_LIMIT = 50;

const applyActive = (
  s: State,
  updater: (r: ResumeData) => ResumeData,
  recordHistory = true,
): Partial<State> => {
  const id = s.activeResumeId;
  const active = s.resumes[id];
  if (!active) return {};

  const updated = touch(updater(active));
  const result: Partial<State> = { resumes: { ...s.resumes, [id]: updated } };

  if (recordHistory) {
    const now = Date.now();
    const shouldPush = now - (lastPushTime[id] ?? 0) > 800;
    lastPushTime[id] = now;
    if (shouldPush) {
      result.history = {
        ...s.history,
        [id]: [...(s.history[id] ?? []), active].slice(-HISTORY_LIMIT),
      };
    }
    result.future = { ...s.future, [id]: [] };
  }

  return result;
};

const initialId = generateId('resume-');
const initialResumes = { [initialId]: createSampleResume(initialId) };

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumes: initialResumes,
      activeResumeId: initialId,
      history: {},
      future: {},

      createResume: (templateId = 'classic', lang?: Lang) => {
        const id = generateId('resume-');
        const resume = createSampleResume(id, lang ?? useLanguageStore.getState().lang);
        resume.globalSettings = { ...resume.globalSettings, template: templateId };
        set((s) => ({
          resumes: { ...s.resumes, [id]: resume },
          activeResumeId: id,
          history: { ...s.history, [id]: [] },
          future: { ...s.future, [id]: [] },
        }));
        return id;
      },

      duplicateResume: (id) => {
        const source = get().resumes[id];
        if (!source) return;
        const newId = generateId('resume-');
        const copy: ResumeData = {
          ...structuredClone(source),
          id: newId,
          title: `${source.title} ${useLanguageStore.getState().lang === 'en' ? '(Copy)' : '(副本)'}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((s) => ({
          resumes: { ...s.resumes, [newId]: copy },
          activeResumeId: newId,
          history: { ...s.history, [newId]: [] },
          future: { ...s.future, [newId]: [] },
        }));
      },

      deleteResume: (id) => {
        set((s) => {
          const { [id]: _removed, ...rest } = s.resumes;
          const { [id]: _removedHistory, ...historyRest } = s.history;
          const { [id]: _removedFuture, ...futureRest } = s.future;
          const ids = Object.keys(rest);
          if (ids.length === 0) {
            const fresh = createBlankResume(generateId('resume-'));
            return {
              resumes: { [fresh.id]: fresh },
              activeResumeId: fresh.id,
              history: { [fresh.id]: [] },
              future: { [fresh.id]: [] },
            };
          }
          const nextActive = s.activeResumeId === id ? ids[0] : s.activeResumeId;
          return {
            resumes: rest,
            activeResumeId: nextActive,
            history: historyRest,
            future: futureRest,
          };
        });
      },

      setActiveResume: (id) => set({ activeResumeId: id }),

      importResume: (resume) => {
        const existing = get().resumes;
        let id = resume.id;
        if (!id || existing[id]) {
          id = generateId('resume-');
        }
        const finalResume = { ...resume, id };
        set((s) => ({
          resumes: { ...s.resumes, [id]: finalResume },
          activeResumeId: id,
          history: { ...s.history, [id]: [] },
          future: { ...s.future, [id]: [] },
        }));
        return id;
      },

      undo: () => {
        set((s) => {
          const id = s.activeResumeId;
          const h = s.history[id] ?? [];
          if (h.length === 0) return {};
          const prev = h[h.length - 1];
          const current = s.resumes[id];
          return {
            resumes: { ...s.resumes, [id]: prev },
            history: { ...s.history, [id]: h.slice(0, -1) },
            future: { ...s.future, [id]: [current, ...(s.future[id] ?? [])] },
          };
        });
      },

      redo: () => {
        set((s) => {
          const id = s.activeResumeId;
          const f = s.future[id] ?? [];
          if (f.length === 0) return {};
          const next = f[0];
          const current = s.resumes[id];
          return {
            resumes: { ...s.resumes, [id]: next },
            history: { ...s.history, [id]: [...(s.history[id] ?? []), current] },
            future: { ...s.future, [id]: f.slice(1) },
          };
        });
      },

      updateResume: (data) => set((s) => applyActive(s, (r) => ({ ...r, ...data }))),

      updateTitle: (title) => set((s) => applyActive(s, (r) => ({ ...r, title }))),

      updateBasicInfo: (data) =>
        set((s) => applyActive(s, (r) => ({ ...r, basic: { ...r.basic, ...data } }))),

      setActiveSection: (sectionId) =>
        set((s) => applyActive(s, (r) => ({ ...r, activeSection: sectionId }), false)),

      addEducation: () =>
        set((s) => applyActive(s, (r) => ({ ...r, education: [...r.education, newEducation()] }))),

      updateEducation: (education) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            education: r.education.map((e) => (e.id === education.id ? education : e)),
          })),
        ),

      removeEducation: (id) =>
        set((s) => applyActive(s, (r) => ({ ...r, education: r.education.filter((e) => e.id !== id) }))),

      reorderEducation: (list) => set((s) => applyActive(s, (r) => ({ ...r, education: list }))),

      addExperience: () =>
        set((s) =>
          applyActive(s, (r) => ({ ...r, experience: [...r.experience, newExperience()] })),
        ),

      updateExperience: (experience) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            experience: r.experience.map((e) => (e.id === experience.id ? experience : e)),
          })),
        ),

      removeExperience: (id) =>
        set((s) =>
          applyActive(s, (r) => ({ ...r, experience: r.experience.filter((e) => e.id !== id) })),
        ),

      reorderExperience: (list) => set((s) => applyActive(s, (r) => ({ ...r, experience: list }))),

      addProject: () =>
        set((s) => applyActive(s, (r) => ({ ...r, projects: [...r.projects, newProject()] }))),

      updateProject: (project) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            projects: r.projects.map((p) => (p.id === project.id ? project : p)),
          })),
        ),

      removeProject: (id) =>
        set((s) => applyActive(s, (r) => ({ ...r, projects: r.projects.filter((p) => p.id !== id) }))),

      reorderProjects: (list) => set((s) => applyActive(s, (r) => ({ ...r, projects: list }))),

      setSkills: (skills) => set((s) => applyActive(s, (r) => ({ ...r, skills }))),

      setSelfEvaluation: (content) =>
        set((s) => applyActive(s, (r) => ({ ...r, selfEvaluation: content }))),

      updateGlobalSettings: (settings) =>
        set((s) =>
          applyActive(s, (r) => ({ ...r, globalSettings: { ...r.globalSettings, ...settings } })),
        ),

      toggleSectionVisibility: (sectionId) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            menuSections: r.menuSections.map((sec) =>
              sec.id === sectionId ? { ...sec, enabled: !sec.enabled } : sec,
            ),
          })),
        ),

      reorderSections: (list) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            menuSections: list.map((sec, i) => ({ ...sec, order: i })),
          })),
        ),

      addCustomSection: () => {
        const active = get().resumes[get().activeResumeId];
        const existing = active.menuSections.map((s) => s.id);
        let n = 1;
        while (existing.includes(`custom-${n}`)) n += 1;
        const id = `custom-${n}`;
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            menuSections: [
              ...r.menuSections,
              {
                id,
                title:
                  useLanguageStore.getState().lang === 'en'
                    ? `Custom Section ${n}`
                    : `自定义模块 ${n}`,
                icon: '✨',
                enabled: true,
                order: r.menuSections.length,
              },
            ],
            customData: { ...r.customData, [id]: [] },
            activeSection: id,
          })),
        );
      },

      removeCustomSection: (sectionId) =>
        set((s) =>
          applyActive(s, (r) => {
            const { [sectionId]: _removed, ...rest } = r.customData;
            return {
              ...r,
              customData: rest,
              menuSections: r.menuSections.filter((sec) => sec.id !== sectionId),
              activeSection: r.activeSection === sectionId ? 'basic' : r.activeSection,
            };
          }),
        ),

      renameSection: (sectionId, title) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            menuSections: r.menuSections.map((sec) =>
              sec.id === sectionId ? { ...sec, title } : sec,
            ),
          })),
        ),

      addCustomItem: (sectionId) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            customData: {
              ...r.customData,
              [sectionId]: [...(r.customData[sectionId] ?? []), newCustomItem()],
            },
          })),
        ),

      updateCustomItem: (sectionId, itemId, updates) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            customData: {
              ...r.customData,
              [sectionId]: (r.customData[sectionId] ?? []).map((item) =>
                item.id === itemId ? { ...item, ...updates } : item,
              ),
            },
          })),
        ),

      removeCustomItem: (sectionId, itemId) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            customData: {
              ...r.customData,
              [sectionId]: (r.customData[sectionId] ?? []).filter((item) => item.id !== itemId),
            },
          })),
        ),

      reorderCustomItems: (sectionId, items) =>
        set((s) =>
          applyActive(s, (r) => ({
            ...r,
            customData: { ...r.customData, [sectionId]: items },
          })),
        ),

      resetSample: () =>
        set((s) => {
          const id = s.activeResumeId;
          const current = s.resumes[id];
          return {
            resumes: {
              ...s.resumes,
              [id]: createSampleResume(id, useLanguageStore.getState().lang),
            },
            history: {
              ...s.history,
              [id]: [...(s.history[id] ?? []), current].slice(-HISTORY_LIMIT),
            },
            future: { ...s.future, [id]: [] },
          };
        }),

      clearAll: () =>
        set((s) => {
          const id = s.activeResumeId;
          const current = s.resumes[id];
          return {
            resumes: {
              ...s.resumes,
              [id]: createBlankResume(id, useLanguageStore.getState().lang),
            },
            history: {
              ...s.history,
              [id]: [...(s.history[id] ?? []), current].slice(-HISTORY_LIMIT),
            },
            future: { ...s.future, [id]: [] },
          };
        }),
    }),
    {
      name: 'ftyourresume-storage-v2',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
      }),
      migrate: (persisted) => {
        const p = (persisted ?? {}) as {
          resumes?: Record<string, ResumeData>;
          activeResumeId?: string;
        };
        if (p.resumes) {
          for (const r of Object.values(p.resumes)) {
            if (typeof r.skills !== 'string') {
              r.skills = Array.isArray(r.skills)
                ? (r.skills as unknown as string[]).map((s) => `- ${s}`).join('\n')
                : '';
            }
            if (Array.isArray(r.menuSections)) {
              r.menuSections = r.menuSections.map((sec) => ({
                ...sec,
                icon: sec.icon || getDefaultSectionIcon(sec.id),
              }));
            }
          }
        }
        return p as { resumes: Record<string, ResumeData>; activeResumeId: string };
      },
    },
  ),
);

export const useActiveResume = () => useResumeStore((s) => s.resumes[s.activeResumeId]);
