import type { ComponentType } from 'react';
import type { ResumeData } from '../../../types/resume';
import { ClassicTemplate } from './ClassicTemplate';
import { ModernTemplate } from './ModernTemplate';
import { MinimalistTemplate } from './MinimalistTemplate';
import { TimelineTemplate } from './TimelineTemplate';
import { ElegantTemplate } from './ElegantTemplate';
import { SwissTemplate } from './SwissTemplate';
import { VividTemplate } from './VividTemplate';
import { LuxuryTemplate } from './LuxuryTemplate';

export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  color: string;
  Component: ComponentType<{ data: ResumeData }>;
}

export const TEMPLATES: TemplateDefinition[] = [
  { id: 'classic', name: '经典单栏', description: '居中标题，清晰稳重', color: '#1f3a5f', Component: ClassicTemplate },
  { id: 'modern', name: '现代布局', description: '突出个人信息', color: '#1677ff', Component: ModernTemplate },
  { id: 'minimalist', name: '极简风格', description: '留白大方，去繁就简', color: '#111111', Component: MinimalistTemplate },
  { id: 'timeline', name: '时间轴', description: '时间线串联个人经历', color: '#0f766e', Component: TimelineTemplate },
  { id: 'elegant', name: '优雅风格', description: '居中排版，精致典雅', color: '#8b4513', Component: ElegantTemplate },
  { id: 'swiss', name: '瑞士风格', description: '强对比、网格化排版', color: '#d62828', Component: SwissTemplate },
  { id: 'vivid', name: '鲜明标题', description: '模块标题色块背景，醒目美观', color: '#0057b8', Component: VividTemplate },
  { id: 'luxury', name: '画报风格', description: '大号衬线 + 窄体无衬线，奢华大气', color: '#b8860b', Component: LuxuryTemplate },
];

export function getTemplate(id?: string): TemplateDefinition {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
