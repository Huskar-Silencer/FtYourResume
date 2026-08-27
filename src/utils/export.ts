import type { ResumeData } from '../types/resume';
import type { Lang } from '../store/useLanguageStore';
import { generateResumeMarkdown } from './markdown';

const INVALID_FILE_NAME_CHAR_REGEX = /[\\/:*?"<>|]/g;

const getSafeFileName = (title?: string) => {
  const normalized = (title || 'resume')
    .trim()
    .replace(INVALID_FILE_NAME_CHAR_REGEX, '_')
    .replace(/\s+/g, ' ');
  return normalized || 'resume';
};

const downloadTextFile = (content: string, fileName: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  window.URL.revokeObjectURL(url);
};

export const exportResumeAsJson = (resume: ResumeData) => {
  const json = JSON.stringify(resume, null, 2);
  downloadTextFile(json, `${getSafeFileName(resume.title)}.json`, 'application/json;charset=utf-8');
};

export const exportResumeAsMarkdown = (resume: ResumeData, lang: Lang = 'zh') => {
  const markdown = generateResumeMarkdown(resume, lang);
  downloadTextFile(markdown, `${getSafeFileName(resume.title)}.md`, 'text/markdown;charset=utf-8');
};
