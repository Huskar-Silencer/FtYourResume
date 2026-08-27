import type { ResumeData } from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import {
  ContactRow,
  CustomSection,
  EducationSection,
  ExperienceSection,
  ProjectSection,
  SelfEvaluationSection,
  SkillSection,
} from './shared';

export function SwissTemplate({ data }: { data: ResumeData }) {
  const { basic, globalSettings: gs, menuSections } = data;
  const accent = gs.themeColor;
  const sections = menuSections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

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
    <div style={{ color: '#111111' }}>
      <header
        data-section-id="basic"
        style={{
          borderBottom: `3px solid ${gs.themeColor}`,
          paddingBottom: gs.sectionSpacing * 0.6,
          marginBottom: gs.sectionSpacing,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
          <div style={{ minWidth: 0 }}>
            {isFieldVisible(basic, 'name') && basic.name ? (
              <h1
                style={{
                  margin: 0,
                  fontSize: gs.baseFontSize * 2.6,
                  fontWeight: 900,
                  lineHeight: 0.95,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                {basic.name}
              </h1>
            ) : null}
            {isFieldVisible(basic, 'title') && basic.title ? (
              <div
                style={{
                  marginTop: 10,
                  fontSize: gs.baseFontSize + 1,
                  fontWeight: 600,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  color: accent,
                }}
              >
                {basic.title}
              </div>
            ) : null}
          </div>

          {isFieldVisible(basic, 'avatar') && basic.avatar ? (
            <img
              src={basic.avatar}
              alt="avatar"
              style={{
                width: 56,
                height: 56,
                objectFit: 'cover',
                flexShrink: 0,
              }}
            />
          ) : null}
        </div>

        <div style={{ marginTop: 16 }}>
          <ContactRow basic={basic} settings={gs} color={accent} />
        </div>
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
                  fontSize: gs.baseFontSize,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                }}
              >
                <span style={{ width: 10, height: 10, background: accent, flexShrink: 0 }} />
                <span style={{ whiteSpace: 'nowrap' }}>{section.title}</span>
              </h2>
              <div style={{ fontWeight: 300 }}>{content}</div>
            </section>
          );
        })}
    </div>
  );
}
