import type { ResumeData } from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import {
  Avatar,
  ContactRow,
  CustomSection,
  EducationSection,
  ExperienceSection,
  ProjectSection,
  SelfEvaluationSection,
  SkillSection,
} from './shared';

export function MinimalistTemplate({ data }: { data: ResumeData }) {
  const { basic, globalSettings: gs, menuSections } = data;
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
        style={{ textAlign: 'center', marginBottom: gs.sectionSpacing * 2 }}
      >
        {isFieldVisible(basic, 'avatar') && basic.avatar ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <Avatar src={basic.avatar} />
          </div>
        ) : null}
        {isFieldVisible(basic, 'name') && basic.name ? (
          <h1
            style={{
              margin: 0,
              fontSize: gs.baseFontSize * 1.9,
              fontWeight: 600,
              letterSpacing: 1,
              lineHeight: 1.2,
              color: gs.themeColor,
            }}
          >
            {basic.name}
          </h1>
        ) : null}
        {isFieldVisible(basic, 'title') && basic.title ? (
          <div style={{ marginTop: 10, fontSize: gs.baseFontSize + 1, color: gs.themeColor }}>
            {basic.title}
          </div>
        ) : null}
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
          <ContactRow basic={basic} settings={gs} color="#999999" />
        </div>
      </header>

      {sections
        .filter((s) => s.id !== 'basic')
        .map((section) => {
          const content = renderContent(section.id);
          if (!content) return null;
          return (
            <section
              key={section.id}
              data-section-id={section.id}
              style={{ marginBottom: gs.sectionSpacing * 1.6 }}
            >
              <h2
                style={{
                  margin: 0,
                  marginBottom: gs.sectionSpacing * 0.7,
                  fontSize: gs.baseFontSize + 2,
                  fontWeight: 600,
                  letterSpacing: 1,
                  color: gs.themeColor,
                }}
              >
                {section.title}
              </h2>
              {content}
            </section>
          );
        })}
    </div>
  );
}
