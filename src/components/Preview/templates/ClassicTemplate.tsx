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
  SectionTitle,
  SkillSection,
} from './shared';

export function ClassicTemplate({ data }: { data: ResumeData }) {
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
    <div style={{ color: '#1f1f1f', fontFamily: 'inherit' }}>
      <header data-section-id="basic" style={{ textAlign: 'center', marginBottom: gs.sectionSpacing }}>
        {isFieldVisible(basic, 'avatar') && basic.avatar ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <Avatar src={basic.avatar} />
          </div>
        ) : null}
        {isFieldVisible(basic, 'name') && basic.name ? (
          <h1 style={{ margin: 0, fontSize: gs.baseFontSize * 1.9, fontWeight: 700, letterSpacing: 1 }}>
            {basic.name}
          </h1>
        ) : null}
        {isFieldVisible(basic, 'title') && basic.title ? (
          <div style={{ marginTop: 6, fontSize: gs.baseFontSize + 2, color: gs.themeColor, fontWeight: 500 }}>
            {basic.title}
          </div>
        ) : null}
        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center' }}>
          <ContactRow basic={basic} settings={gs} color={gs.themeColor} />
        </div>
      </header>

      {sections
        .filter((s) => s.id !== 'basic')
        .map((section) => {
          const content = renderContent(section.id);
          if (!content) return null;
          return (
            <section key={section.id} data-section-id={section.id} style={{ marginBottom: gs.sectionSpacing }}>
              <SectionTitle settings={gs}>{section.title}</SectionTitle>
              {content}
            </section>
          );
        })}
    </div>
  );
}
