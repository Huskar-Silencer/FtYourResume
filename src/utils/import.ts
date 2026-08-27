import type { BasicInfo, Education, Experience, GlobalSettings, Project, ResumeData } from '../types/resume';
import type { Lang } from '../store/useLanguageStore';
import { getDefaultSectionIcon } from '../types/resume';
import { createBlankResume } from '../config/initialResumeData';
import { generateId } from './uuid';

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object';

const ensureItems = <T extends { id: string; visible: boolean }>(value: unknown): T[] => {
  if (!Array.isArray(value)) return [];
  return value
    .filter(isObj)
    .map((item, i) => ({
      ...(item as unknown as T),
      id: typeof item.id === 'string' && item.id ? item.id : `${generateId('item-')}-${i}`,
      visible: typeof item.visible === 'boolean' ? item.visible : true,
    }));
};

export const normalizeImportedResume = (data: unknown, lang: Lang = 'zh'): ResumeData | null => {
  if (!isObj(data) || !isObj(data.basic)) return null;

  const base = createBlankResume(generateId('resume-'), lang);
  const globalSettings: GlobalSettings = isObj(data.globalSettings)
    ? { ...base.globalSettings, ...(data.globalSettings as Partial<GlobalSettings>) }
    : base.globalSettings;

  const resume: ResumeData = {
    ...base,
    id: typeof data.id === 'string' && data.id ? data.id : base.id,
    title:
      typeof data.title === 'string' && data.title
        ? data.title
        : lang === 'en'
          ? 'Imported Resume'
          : '导入的简历',
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
    basic: { ...base.basic, ...(data.basic as Partial<BasicInfo>) },
    education: ensureItems<Education>(data.education),    experience: ensureItems<Experience>(data.experience),
    projects: ensureItems<Project>(data.projects),
    skills:
      typeof data.skills === 'string'
        ? data.skills
        : Array.isArray(data.skills)
          ? data.skills.map((s) => `- ${String(s)}`).join('\n')
          : '',
    selfEvaluation: typeof data.selfEvaluation === 'string' ? data.selfEvaluation : '',
    customData: isObj(data.customData) ? (data.customData as ResumeData['customData']) : {},
    activeSection: typeof data.activeSection === 'string' ? data.activeSection : 'basic',
    globalSettings,
  };

  if (Array.isArray(data.menuSections) && data.menuSections.length > 0) {
    resume.menuSections = data.menuSections
      .filter(isObj)
      .filter((sec) => typeof sec.id === 'string' && sec.id)
      .map((sec, i) => ({
        id: sec.id as string,
        title: typeof sec.title === 'string' ? (sec.title as string) : (sec.id as string),
        icon:
          typeof sec.icon === 'string'
            ? (sec.icon as string)
            : getDefaultSectionIcon(sec.id as string),
        enabled: typeof sec.enabled === 'boolean' ? (sec.enabled as boolean) : true,
        order: typeof sec.order === 'number' ? (sec.order as number) : i,
      }));
  }

  const rawCustomFields = (data.basic as Record<string, unknown> | undefined)?.customFields;
  if (Array.isArray(rawCustomFields)) {
    resume.basic.customFields = rawCustomFields
      .filter(isObj)
      .map((cf, i) => ({
        id: typeof cf.id === 'string' && cf.id ? cf.id : `${generateId('cf-')}-${i}`,
        label: typeof cf.label === 'string' ? cf.label : '',
        value: typeof cf.value === 'string' ? cf.value : '',
        visible: cf.visible !== false,
      }));
  }

  return resume;
};

export const parseImportedResume = (json: string, lang: Lang = 'zh'): ResumeData | null => {
  try {
    return normalizeImportedResume(JSON.parse(json), lang);
  } catch {
    return null;
  }
};
