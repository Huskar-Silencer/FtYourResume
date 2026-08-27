import type { GlobalSettings, MenuSection, ResumeData } from '../types/resume';
import type { Lang } from '../store/useLanguageStore';

export const initialGlobalSettings: GlobalSettings = {
  template: 'classic',
  themeColor: '#0047ab',
  fontFamily: 'default',
  baseFontSize: 14,
  pagePadding: 40,
  paragraphSpacing: 8,
  lineHeight: 1.6,
  sectionSpacing: 22,
  autoOnePage: false,
};

const sectionTitles: Record<Lang, Record<string, string>> = {
  zh: {
    basic: '基本信息',
    education: '教育经历',
    experience: '工作经历',
    projects: '项目经历',
    skills: '专业技能',
    selfEvaluation: '自我评价',
  },
  en: {
    basic: 'Basic Info',
    education: 'Education',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    selfEvaluation: 'Self-evaluation',
  },
};

const makeMenuSections = (lang: Lang): MenuSection[] => {
  const t = sectionTitles[lang];
  const icons: Record<string, string> = {
    basic: '👤',
    education: '🎓',
    experience: '💼',
    projects: '🚀',
    skills: '⚡',
    selfEvaluation: '💬',
  };
  return [
    { id: 'basic', title: t.basic, icon: icons.basic, enabled: true, order: 0 },
    { id: 'education', title: t.education, icon: icons.education, enabled: true, order: 1 },
    { id: 'experience', title: t.experience, icon: icons.experience, enabled: true, order: 2 },
    { id: 'projects', title: t.projects, icon: icons.projects, enabled: true, order: 3 },
    { id: 'skills', title: t.skills, icon: icons.skills, enabled: true, order: 4 },
    { id: 'selfEvaluation', title: t.selfEvaluation, icon: icons.selfEvaluation, enabled: true, order: 5 },
  ];
};

export const createSampleResume = (id: string, lang: Lang = 'zh'): ResumeData => {
  const now = new Date().toISOString();
  const isEn = lang === 'en';
  return {
    id,
    title: isEn ? 'John Smith - Senior Frontend Engineer' : '张晓明 - 高级前端工程师',
    createdAt: now,
    updatedAt: now,
    basic: {
      name: isEn ? 'John Smith' : '张晓明',
      title: isEn ? 'Senior Frontend Engineer' : '高级前端工程师',
      email: isEn ? 'john.smith@example.com' : 'zhangsan@example.com',
      phone: isEn ? '555-123-4567' : '13800138000',
      location: isEn ? 'San Francisco, CA' : '北京市朝阳区',
      birthDate: '1995-03',
      employmentStatus: isEn ? 'Available' : '离职',
      website: isEn ? 'https://johnsmith.dev' : 'https://zhangsan.dev',
      github: isEn ? 'https://github.com/johnsmith' : 'https://github.com/zhangsan',
      linkedin: isEn ? 'https://linkedin.com/in/johnsmith' : 'https://linkedin.com/in/zhangsan',
      weixin: isEn ? 'john_smith' : 'zhangsan_dev',
      avatar: '',
      customFields: [],
    },
    education: [
      {
        id: 'edu-1',
        school: isEn ? 'Stanford University' : '北京大学',
        major: isEn ? 'Computer Science' : '计算机科学与技术',
        degree: isEn ? 'Bachelor' : '本科',
        startDate: '2013-09',
        endDate: '2017-06',
        description: isEn
          ? 'Core courses: Data Structures, Algorithms, Operating Systems, Computer Networks\nTop 5% of class, awarded first-class scholarship for three years\nContributed to open-source projects, earned GitHub Campus Expert certification'
          : '主修课程：数据结构、算法设计、操作系统、计算机网络\n专业排名前 5%，连续三年获得一等奖学金\n参与开源项目贡献，获得 GitHub Campus Expert 认证',
        visible: true,
      },
    ],
    experience: [
      {
        id: 'exp-1',
        company: isEn ? 'ByteDance' : '字节跳动',
        position: isEn ? 'Senior Frontend Engineer' : '高级前端工程师',
        date: '2021.07 - 2024.12',
        details: isEn
          ? 'Led development and maintenance of the TikTok Creator Platform, designing technical solutions for core features\nOptimized build configuration, reducing build time from 8 minutes to 2 minutes\nDesigned and implemented a component library, increasing code reuse by 70%\nLed performance optimization, reducing first-screen load time by 50%'
          : '负责抖音创作者平台的开发与维护，主导多个核心功能的技术方案设计\n优化项目工程化配置，将构建时间从 8 分钟优化至 2 分钟\n设计并实现组件库，提升代码复用率达 70%\n主导性能优化项目，使平台首屏加载时间减少 50%',
        visible: true,
      },
      {
        id: 'exp-2',
        company: isEn ? 'NetEase' : '网易',
        position: isEn ? 'Frontend Engineer' : '前端工程师',
        date: '2017.07 - 2021.06',
        details: isEn
          ? 'Participated in frontend architecture design and feature development for the e-commerce platform\nBuilt a micro-frontend system based on React and TypeScript\nResponsible for monitoring and performance optimization'
          : '参与电商中台的前端架构设计与功能开发\n基于 React 与 TypeScript 搭建微前端体系\n负责监控与性能优化，保障核心页面稳定运行',
        visible: true,
      },
    ],
    projects: [
      {
        id: 'prj-1',
        name: isEn ? 'TikTok Creator Platform' : '抖音创作者中台',
        role: isEn ? 'Frontend Lead' : '前端负责人',
        date: '2022.06 - 2023.12',
        link: 'https://example.com',
        description: isEn
          ? 'React-based analytics and content management platform serving millions of creators\nUsed Redux for state management to handle complex data flows\nImplemented code splitting and lazy loading to optimize performance'
          : '基于 React 开发的创作者数据分析和内容管理平台，服务百万级创作者群体\n使用 Redux 进行状态管理，实现复杂数据流的高效处理\n实施代码分割和懒加载策略，优化大规模应用的加载性能',
        visible: true,
      },
      {
        id: 'prj-2',
        name: isEn ? 'Frontend Monitoring Platform' : '前端监控平台',
        role: isEn ? 'Technical Lead' : '技术负责人',
        date: '2021.09 - 2022.03',
        link: '',
        description: isEn
          ? 'Complete frontend monitoring solution covering error tracking, performance monitoring, and user behavior analysis\nBuilt with Vue and Element UI, providing real-time monitoring data and visualization tools'
          : '完整的前端监控解决方案，包含错误监控、性能监控、用户行为分析\n基于 Vue 和 Element UI 构建，提供实时的监控数据和可视化分析工具',
        visible: true,
      },
    ],
    skills: isEn
      ? '- Frontend frameworks: React, Vue.js, Next.js\n- Languages: TypeScript, JavaScript (ES6+), HTML5, CSS3\n- UI/Styling: Ant Design, TailwindCSS, Sass/Less\n- State management: Redux, Zustand, React Query\n- Build tools: Webpack, Vite, Rollup, ESLint\n- Testing: Jest, React Testing Library, Cypress'
      : '- 前端框架：React、Vue.js、Next.js\n- 开发语言：TypeScript、JavaScript (ES6+)、HTML5、CSS3\n- UI/样式：Ant Design、TailwindCSS、Sass/Less\n- 状态管理：Redux、Zustand、React Query\n- 工程化工具：Webpack、Vite、Rollup、ESLint\n- 测试工具：Jest、React Testing Library、Cypress',
    selfEvaluation: isEn
      ? '8 years of frontend development experience, leading technology selection and architecture design for large projects\nFocused on code quality and engineering practices, with strong teamwork and communication skills\nPassionate about staying up-to-date with frontend technology'
      : '具备 8 年前端开发经验，主导过多个大型项目的技术选型与架构设计\n注重代码质量与工程化建设，有良好的团队协作与沟通能力\n持续关注前端前沿技术，保持学习热情',
    customData: {},
    menuSections: makeMenuSections(lang),
    activeSection: 'basic',
    globalSettings: initialGlobalSettings,
  };
};

export const createBlankResume = (id: string, lang: Lang = 'zh'): ResumeData => {
  const now = new Date().toISOString();
  return {
    id,
    title: lang === 'en' ? 'New Resume' : '新建简历',
    createdAt: now,
    updatedAt: now,
    basic: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      birthDate: '',
      employmentStatus: '',
      website: '',
      github: '',
      linkedin: '',
      weixin: '',
      avatar: '',
      customFields: [],
    },
    education: [],
    experience: [],
    projects: [],
    skills: '',
    selfEvaluation: '',
    customData: {},
    menuSections: makeMenuSections(lang),
    activeSection: 'basic',
    globalSettings: initialGlobalSettings,
  };
};
