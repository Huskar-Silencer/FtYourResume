export interface CustomField {
  id: string;
  label: string;
  value: string;
  visible: boolean;
}

export interface BasicInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  birthDate: string;
  employmentStatus: string;
  website: string;
  github: string;
  linkedin: string;
  weixin: string;
  avatar: string;
  customFields: CustomField[];
  fieldVisibility?: Record<string, boolean>;
}

export const isFieldVisible = (basic: BasicInfo, field: string) =>
  basic.fieldVisibility?.[field] !== false;

export interface Education {
  id: string;
  school: string;
  major: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
  visible: boolean;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  date: string;
  details: string;
  visible: boolean;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  date: string;
  link: string;
  description: string;
  visible: boolean;
}

export interface CustomItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export type TemplateId =
  | 'classic'
  | 'modern'
  | 'minimalist'
  | 'timeline'
  | 'elegant'
  | 'swiss'
  | 'vivid'
  | 'luxury';

export interface GlobalSettings {
  template: TemplateId;
  themeColor: string;
  fontFamily: string;
  baseFontSize: number;
  pagePadding: number;
  paragraphSpacing: number;
  lineHeight: number;
  sectionSpacing: number;
  autoOnePage: boolean;
}

export interface MenuSection {
  id: string;
  title: string;
  icon: string;
  enabled: boolean;
  order: number;
}

export interface ResumeData {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  basic: BasicInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string;
  selfEvaluation: string;
  customData: Record<string, CustomItem[]>;
  menuSections: MenuSection[];
  activeSection: string;
  globalSettings: GlobalSettings;
}

export const THEME_COLORS = [
  '#000000',
  '#1a1a1a',
  '#333333',
  '#4d4d4d',
  '#0047ab',
  '#8b0000',
  '#2e8b57',
  '#4b0082',
  '#b45309',
  '#0f766e',
];

export const DEFAULT_SECTION_ICONS: Record<string, string> = {
  basic: '👤',
  education: '🎓',
  experience: '💼',
  projects: '🚀',
  skills: '⚡',
  selfEvaluation: '💬',
};

export const getDefaultSectionIcon = (id: string) =>
  id.startsWith('custom') ? '✨' : (DEFAULT_SECTION_ICONS[id] ?? '📄');

export const FONT_OPTIONS = [
  { value: 'default', label: '系统默认' },
  { value: 'alibaba', label: '阿里巴巴普惠体' },
  { value: 'misans', label: '小米 MiSans' },
  { value: 'notosanssc', label: '思源黑体' },
  { value: 'sourcehanserifsc', label: '思源宋体' },
  { value: 'yahei', label: '微软雅黑' },
  { value: 'dengxian', label: '等线' },
  { value: 'simhei', label: '黑体' },
  { value: 'pingfang', label: '苹方 (macOS)' },
  { value: 'simsun', label: '宋体' },
  { value: 'kaiti', label: '楷体' },
  { value: 'fangsong', label: '仿宋' },
  { value: 'liti', label: '隶书' },
  { value: 'youyuan', label: '幼圆' },
  { value: 'georgia', label: 'Georgia' },
  { value: 'serif', label: '衬线 Serif' },
  { value: 'sans', label: '无衬线 Sans-serif' },
];

export const FONT_FAMILY_MAP: Record<string, string> = {
  default: 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  alibaba: '"Alibaba PuHuiTi", "PingFang SC", "Microsoft YaHei", sans-serif',
  misans: '"MiSans", "PingFang SC", "Microsoft YaHei", sans-serif',
  notosanssc: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
  sourcehanserifsc: '"Source Han Serif SC", "Noto Serif SC", "SimSun", serif',
  yahei: '"Microsoft YaHei", "微软雅黑", "PingFang SC", "Hiragino Sans GB", sans-serif',
  dengxian: '"DengXian", "等线", "Microsoft YaHei", sans-serif',
  simhei: '"SimHei", "黑体", "Heiti SC", "PingFang SC", sans-serif',
  pingfang: '"PingFang SC", "苹方", "Microsoft YaHei", "Hiragino Sans GB", sans-serif',
  simsun: '"SimSun", "宋体", "Songti SC", "Noto Serif SC", serif',
  kaiti: '"KaiTi", "楷体", "Kaiti SC", "STKaiti", serif',
  fangsong: '"FangSong", "仿宋", "STFangsong", "Songti SC", serif',
  liti: '"LiSu", "隶书", "STLiti", serif',
  youyuan: '"YouYuan", "幼圆", "STYuanti", sans-serif',
  georgia: 'Georgia, "Times New Roman", serif',
  serif: '"Songti SC", "Noto Serif SC", SimSun, Georgia, "Times New Roman", serif',
  sans: '"PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Helvetica Neue", Arial, sans-serif',
};
