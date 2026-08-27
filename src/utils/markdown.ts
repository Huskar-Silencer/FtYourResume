import type { ResumeData } from '../types/resume';
import type { Lang } from '../store/useLanguageStore';

const pick = (...values: Array<string | undefined>) => values.filter((v) => v && v.trim()).join(' | ');

const normalizeBlock = (block: string) => block.replace(/\n{3,}/g, '\n\n').trim();

const labels = (lang: Lang) =>
  lang === 'en'
    ? {
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
        status: 'Status',
        birth: 'Birth date',
        weixin: 'WeChat',
        website: 'Website',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        projectLink: 'Project link',
        untitled: 'Untitled',
        resume: 'Resume',
      }
    : {
        email: '邮箱',
        phone: '电话',
        location: '所在地',
        status: '求职状态',
        birth: '出生日期',
        weixin: '微信',
        website: '网站',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        projectLink: '项目链接',
        untitled: '未命名',
        resume: '简历',
      };

export function generateResumeMarkdown(resume: ResumeData, lang: Lang = 'zh'): string {
  const L = labels(lang);
  const sections = resume.menuSections
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);
  const b = resume.basic;
  const blocks: string[] = [`# ${resume.title || L.resume}`];

  for (const section of sections) {
    let content = '';

    switch (section.id) {
      case 'basic': {
        const lines: string[] = [];
        if (b.name) lines.push(`### ${b.name}`);
        if (b.title) lines.push(b.title);
        if (b.email) lines.push(`- ${L.email}: ${b.email}`);
        if (b.phone) lines.push(`- ${L.phone}: ${b.phone}`);
        if (b.location) lines.push(`- ${L.location}: ${b.location}`);
        if (b.employmentStatus) lines.push(`- ${L.status}: ${b.employmentStatus}`);
        if (b.birthDate) lines.push(`- ${L.birth}: ${b.birthDate}`);
        if (b.weixin) lines.push(`- ${L.weixin}: ${b.weixin}`);
        if (b.website) lines.push(`- ${L.website}: ${b.website}`);
        if (b.github) lines.push(`- ${L.github}: ${b.github}`);
        if (b.linkedin) lines.push(`- ${L.linkedin}: ${b.linkedin}`);
        for (const cf of b.customFields ?? []) {
          if (cf.visible === false || !cf.value) continue;
          lines.push(cf.label ? `- ${cf.label}: ${cf.value}` : `- ${cf.value}`);
        }
        content = lines.join('\n');
        break;
      }
      case 'education':
        content = resume.education
          .filter((e) => e.visible)
          .map((e) =>
            normalizeBlock(
              [`### ${pick(e.school, e.major)}`, pick(e.degree, `${e.startDate} - ${e.endDate}`) && `_${pick(e.degree, `${e.startDate} - ${e.endDate}`)}_`, e.description]
                .filter(Boolean)
                .join('\n\n'),
            ),
          )
          .join('\n\n');
        break;
      case 'experience':
        content = resume.experience
          .filter((e) => e.visible)
          .map((e) =>
            normalizeBlock(
              [`### ${pick(e.company, e.position)}`, e.date && `_${e.date}_`, e.details]
                .filter(Boolean)
                .join('\n\n'),
            ),
          )
          .join('\n\n');
        break;
      case 'projects':
        content = resume.projects
          .filter((p) => p.visible)
          .map((p) =>
            normalizeBlock(
              [`### ${p.name}`, pick(p.role, p.date) && `_${pick(p.role, p.date)}_`, p.description, p.link && `[${L.projectLink}](${p.link})`]
                .filter(Boolean)
                .join('\n\n'),
            ),
          )
          .join('\n\n');
        break;
      case 'skills':
        content = resume.skills;
        break;
      case 'selfEvaluation':
        content = resume.selfEvaluation;
        break;
      default:
        content = (resume.customData[section.id] ?? [])
          .map((item) =>
            normalizeBlock(
              [`### ${item.title || item.subtitle || L.untitled}`, pick(item.subtitle, item.date) && `_${pick(item.subtitle, item.date)}_`, item.description]
                .filter(Boolean)
                .join('\n\n'),
            ),
          )
          .join('\n\n');
        break;
    }

    if (content.trim()) {
      blocks.push(`## ${section.title}\n\n${content}`);
    }
  }

  return normalizeBlock(blocks.join('\n\n'));
}
