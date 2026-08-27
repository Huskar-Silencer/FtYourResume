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
  WechatOutlined,
} from '@ant-design/icons';
import type { ResumeData } from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import {
  Avatar,
  CustomSection,
  EducationSection,
  ExperienceSection,
  ProjectSection,
  SelfEvaluationSection,
  SkillSection,
} from './shared';

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { basic, globalSettings: gs, menuSections } = data;
  const sections = menuSections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

  const contacts: Array<{ icon: ReactNode; text: string }> = [];
  if (isFieldVisible(basic, 'email') && basic.email) contacts.push({ icon: <MailOutlined />, text: basic.email });
  if (isFieldVisible(basic, 'phone') && basic.phone) contacts.push({ icon: <PhoneOutlined />, text: basic.phone });
  if (isFieldVisible(basic, 'location') && basic.location) contacts.push({ icon: <EnvironmentOutlined />, text: basic.location });
  if (isFieldVisible(basic, 'birthDate') && basic.birthDate) contacts.push({ icon: <CalendarOutlined />, text: basic.birthDate });
  if (isFieldVisible(basic, 'employmentStatus') && basic.employmentStatus) contacts.push({ icon: <ProfileOutlined />, text: basic.employmentStatus });
  if (isFieldVisible(basic, 'weixin') && basic.weixin) contacts.push({ icon: <WechatOutlined />, text: basic.weixin });
  if (isFieldVisible(basic, 'website') && basic.website) contacts.push({ icon: <LinkOutlined />, text: basic.website });
  if (isFieldVisible(basic, 'github') && basic.github) contacts.push({ icon: <GithubOutlined />, text: basic.github });
  if (isFieldVisible(basic, 'linkedin') && basic.linkedin) contacts.push({ icon: <LinkedinOutlined />, text: basic.linkedin });

  const renderContent = (sectionId: string) => {
    switch (sectionId) {
      case 'education':
        return <EducationSection list={data.education} settings={gs} />;
      case 'experience':
        return <ExperienceSection list={data.experience} settings={gs} />;
      case 'projects':
        return <ProjectSection list={data.projects} settings={gs} />;
      case 'skills':
        return <SkillSection skills={data.skills} settings={gs} />;
      case 'selfEvaluation':
        return <SelfEvaluationSection content={data.selfEvaluation} settings={gs} />;
      default:
        return <CustomSection items={data.customData[sectionId] ?? []} settings={gs} />;
    }
  };

  return (
    <div style={{ color: '#1f1f1f' }}>
      <header
        data-section-id="basic"
        style={{
          paddingBottom: gs.sectionSpacing,
          marginBottom: gs.sectionSpacing,
          borderBottom: `2px solid ${gs.themeColor}`,
        }}
      >
        {isFieldVisible(basic, 'avatar') && basic.avatar ? (
          <div style={{ marginBottom: 12 }}>
            <Avatar src={basic.avatar} />
          </div>
        ) : null}
        {isFieldVisible(basic, 'name') && basic.name ? (
          <h1 style={{ margin: 0, fontSize: gs.baseFontSize * 2, fontWeight: 700, letterSpacing: 0.5 }}>
            {basic.name}
          </h1>
        ) : null}
        {isFieldVisible(basic, 'title') && basic.title ? (
          <div style={{ marginTop: 8, fontSize: gs.baseFontSize + 1, fontWeight: 600, color: gs.themeColor }}>
            {basic.title}
          </div>
        ) : null}
        {contacts.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
            {contacts.map((c, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '3px 12px',
                  borderRadius: 999,
                  background: `${gs.themeColor}14`,
                  color: gs.themeColor,
                  fontSize: gs.baseFontSize - 1,
                  lineHeight: 1.6,
                }}
              >
                {c.icon}
                {c.text}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      {sections
        .filter((s) => s.id !== 'basic')
        .map((section) => {
          const content = renderContent(section.id);
          if (!content) return null;
          return (
            <section key={section.id} data-section-id={section.id} style={{ marginBottom: gs.sectionSpacing }}>
              <h2
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  margin: 0,
                  marginBottom: gs.sectionSpacing * 0.5,
                  fontSize: gs.baseFontSize + 2,
                  fontWeight: 700,
                  color: gs.themeColor,
                }}
              >
                <span
                  style={{
                    width: 4,
                    height: gs.baseFontSize + 2,
                    background: gs.themeColor,
                    borderRadius: 2,
                    flexShrink: 0,
                  }}
                />
                {section.title}
              </h2>
              {content}
            </section>
          );
        })}
    </div>
  );
}
