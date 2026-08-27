import type { ReactNode } from 'react';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  LinkedinOutlined,
  LinkOutlined,
  MailOutlined,
  PhoneOutlined,
  ProfileOutlined,
  TagOutlined,
  WechatOutlined,
} from '@ant-design/icons';
import type { BasicInfo, CustomItem, Education, Experience, GlobalSettings, Project } from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import { MarkdownContent } from '../../Markdown';

export function SectionTitle({
  children,
  settings,
}: {
  children: ReactNode;
  settings: GlobalSettings;
}) {
  return (
    <h2
      style={{
        margin: 0,
        paddingBottom: 6,
        marginBottom: settings.sectionSpacing * 0.5,
        fontSize: settings.baseFontSize + 2,
        fontWeight: 700,
        color: settings.themeColor,
        borderBottom: `2px solid ${settings.themeColor}40`,
        letterSpacing: 0.5,
      }}
    >
      {children}
    </h2>
  );
}

export function Avatar({ src, size = 56 }: { src?: string; size?: number }) {
  if (!src) return null;
  return (
    <img
      src={src}
      alt="Avatar"
      style={{
        width: size,
        height: size,
        objectFit: 'cover',
        borderRadius: '50%',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}

export function ContactRow({
  basic,
  settings,
  color,
}: {
  basic: BasicInfo;
  settings: GlobalSettings;
  color?: string;
}) {
  const items: Array<{ icon: ReactNode; text: string }> = [];
  if (isFieldVisible(basic, 'email') && basic.email) items.push({ icon: <MailOutlined />, text: basic.email });
  if (isFieldVisible(basic, 'phone') && basic.phone) items.push({ icon: <PhoneOutlined />, text: basic.phone });
  if (isFieldVisible(basic, 'location') && basic.location) items.push({ icon: <EnvironmentOutlined />, text: basic.location });
  if (isFieldVisible(basic, 'birthDate') && basic.birthDate) items.push({ icon: <CalendarOutlined />, text: basic.birthDate });
  if (isFieldVisible(basic, 'employmentStatus') && basic.employmentStatus) items.push({ icon: <ProfileOutlined />, text: basic.employmentStatus });
  if (isFieldVisible(basic, 'weixin') && basic.weixin) items.push({ icon: <WechatOutlined />, text: basic.weixin });
  if (isFieldVisible(basic, 'website') && basic.website) items.push({ icon: <LinkOutlined />, text: basic.website });
  if (isFieldVisible(basic, 'github') && basic.github) items.push({ icon: <GithubOutlined />, text: basic.github });
  if (isFieldVisible(basic, 'linkedin') && basic.linkedin) items.push({ icon: <LinkedinOutlined />, text: basic.linkedin });

  for (const cf of basic.customFields ?? []) {
    if (cf.visible === false) continue;
    if (!cf.value && !cf.label) continue;
    const text = cf.label ? `${cf.label}: ${cf.value}` : cf.value;
    items.push({ icon: <TagOutlined />, text });
  }

  if (items.length === 0) return null;
  const itemColor = color ?? settings.themeColor;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px 16px',
        fontSize: settings.baseFontSize - 1,
        lineHeight: settings.lineHeight,
      }}
    >
      {items.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ color: itemColor }}>{item.icon}</span>
          <span style={{ color: color ? 'inherit' : undefined }}>{item.text}</span>
        </span>
      ))}
    </div>
  );
}

export function EntryBlock({
  title,
  subtitle,
  date,
  right,
  text,
  settings,
  color,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  right?: string;
  text?: string;
  settings: GlobalSettings;
  color?: string;
}) {
  return (
    <div style={{ marginBottom: settings.paragraphSpacing + 4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontSize: settings.baseFontSize, fontWeight: 600, color }}>
          {title}
          {subtitle ? (
            <span style={{ fontWeight: 400, opacity: 0.75, marginLeft: 8 }}>{subtitle}</span>
          ) : null}
        </span>
        <span style={{ fontSize: settings.baseFontSize - 1, opacity: 0.65, whiteSpace: 'nowrap' }}>
          {date || right}
        </span>
      </div>
      {text ? (
        <div style={{ marginTop: 4, fontSize: settings.baseFontSize, lineHeight: settings.lineHeight }}>
          <MarkdownContent>{text}</MarkdownContent>
        </div>
      ) : null}
    </div>
  );
}

export function EducationSection({
  list,
  settings,
  color,
}: {
  list: Education[];
  settings: GlobalSettings;
  color?: string;
}) {
  const visible = list.filter((e) => e.visible);
  if (visible.length === 0) return null;
  return (
    <div>
      {visible.map((e) => (
        <EntryBlock
          key={e.id}
          title={e.school}
          subtitle={[e.major, e.degree].filter(Boolean).join(' · ')}
          date={`${e.startDate} - ${e.endDate}`}
          text={e.description}
          settings={settings}
          color={color}
        />
      ))}
    </div>
  );
}

export function ExperienceSection({
  list,
  settings,
  color,
}: {
  list: Experience[];
  settings: GlobalSettings;
  color?: string;
}) {
  const visible = list.filter((e) => e.visible);
  if (visible.length === 0) return null;
  return (
    <div>
      {visible.map((e) => (
        <EntryBlock
          key={e.id}
          title={e.company}
          subtitle={e.position}
          date={e.date}
          text={e.details}
          settings={settings}
          color={color}
        />
      ))}
    </div>
  );
}

export function ProjectSection({
  list,
  settings,
  color,
}: {
  list: Project[];
  settings: GlobalSettings;
  color?: string;
}) {
  const visible = list.filter((p) => p.visible);
  if (visible.length === 0) return null;
  return (
    <div>
      {visible.map((p) => (
        <EntryBlock
          key={p.id}
          title={p.name}
          subtitle={p.role}
          date={p.date}
          right={p.link}
          text={p.description}
          settings={settings}
          color={color}
        />
      ))}
    </div>
  );
}

export function SkillSection({
  skills,
  settings,
  color,
}: {
  skills: string;
  settings: GlobalSettings;
  color?: string;
}) {
  if (!skills.trim()) return null;
  return (
    <div style={{ fontSize: settings.baseFontSize, lineHeight: settings.lineHeight, color }}>
      <MarkdownContent>{skills}</MarkdownContent>
    </div>
  );
}

export function SelfEvaluationSection({
  content,
  settings,
  color,
}: {
  content: string;
  settings: GlobalSettings;
  color?: string;
}) {
  if (!content.trim()) return null;
  return (
    <div style={{ fontSize: settings.baseFontSize, lineHeight: settings.lineHeight, color }}>
      <MarkdownContent>{content}</MarkdownContent>
    </div>
  );
}

export function CustomSection({
  items,
  settings,
  color,
}: {
  items: CustomItem[];
  settings: GlobalSettings;
  color?: string;
}) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      {items.map((item) => (
        <EntryBlock
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          date={item.date}
          text={item.description}
          settings={settings}
          color={color}
        />
      ))}
    </div>
  );
}
