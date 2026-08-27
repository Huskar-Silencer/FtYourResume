import type { CustomItem, Education, Experience, GlobalSettings, Project, ResumeData } from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import { MarkdownContent } from '../../Markdown';
import { Avatar, ContactRow, SelfEvaluationSection, SkillSection } from './shared';

const SERIF = '"Source Han Serif SC", "Noto Serif SC", "Songti SC", Georgia, serif';
const SANS = '"Noto Sans SC", "MiSans", "PingFang SC", "Helvetica Neue", sans-serif';

function LuxuryEntry({
  title,
  subtitle,
  date,
  text,
  settings,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  text?: string;
  settings: GlobalSettings;
}) {
  return (
    <div style={{ marginBottom: settings.paragraphSpacing + 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 14 }}>
        <span style={{ fontFamily: SERIF, fontSize: settings.baseFontSize + 1, fontWeight: 500 }}>
          {title}
          {subtitle ? (
            <span
              style={{
                fontFamily: SANS,
                fontSize: settings.baseFontSize - 1,
                fontWeight: 400,
                color: '#999999',
                letterSpacing: 1,
                marginLeft: 10,
              }}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
        {date ? (
          <span
            style={{
              fontFamily: SANS,
              fontSize: settings.baseFontSize - 1,
              fontWeight: 300,
              color: '#aaaaaa',
              letterSpacing: 1,
              whiteSpace: 'nowrap',
            }}
          >
            {date}
          </span>
        ) : null}
      </div>
      {text ? (
        <div
          style={{
            marginTop: 5,
            fontFamily: SANS,
            fontSize: settings.baseFontSize,
            fontWeight: 300,
            lineHeight: settings.lineHeight,
            color: '#444444',
          }}
        >
          <MarkdownContent>{text}</MarkdownContent>
        </div>
      ) : null}
    </div>
  );
}

export function LuxuryTemplate({ data }: { data: ResumeData }) {
  const { basic, globalSettings: gs, menuSections } = data;
  const sections = menuSections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

  const renderContent = (sectionId: string) => {
    switch (sectionId) {
      case 'education':
        return (
          <div>
            {data.education
              .filter((e) => e.visible)
              .map((e: Education) => (
                <LuxuryEntry
                  key={e.id}
                  title={e.school}
                  subtitle={[e.major, e.degree].filter(Boolean).join(' · ')}
                  date={`${e.startDate} - ${e.endDate}`}
                  text={e.description}
                  settings={gs}
                />
              ))}
          </div>
        );
      case 'experience':
        return (
          <div>
            {data.experience
              .filter((e) => e.visible)
              .map((e: Experience) => (
                <LuxuryEntry
                  key={e.id}
                  title={e.company}
                  subtitle={e.position}
                  date={e.date}
                  text={e.details}
                  settings={gs}
                />
              ))}
          </div>
        );
      case 'projects':
        return (
          <div>
            {data.projects
              .filter((p) => p.visible)
              .map((p: Project) => (
                <LuxuryEntry
                  key={p.id}
                  title={p.name}
                  subtitle={p.role}
                  date={p.date}
                  text={p.description}
                  settings={gs}
                />
              ))}
          </div>
        );
      case 'skills':
        return (
          <div style={{ fontFamily: SANS, fontWeight: 300 }}>
            <SkillSection skills={data.skills} settings={gs} color="#444444" />
          </div>
        );
      case 'selfEvaluation':
        return (
          <div style={{ fontFamily: SANS, fontWeight: 300 }}>
            <SelfEvaluationSection content={data.selfEvaluation} settings={gs} color="#444444" />
          </div>
        );
      default:
        return (
          <div>
            {(data.customData[sectionId] ?? []).map((c: CustomItem) => (
              <LuxuryEntry
                key={c.id}
                title={c.title}
                subtitle={c.subtitle}
                date={c.date}
                text={c.description}
                settings={gs}
              />
            ))}
          </div>
        );
    }
  };

  return (
    <div style={{ color: '#1a1a1a', fontFamily: SANS }}>
      <header
        data-section-id="basic"
        style={{
          textAlign: 'center',
          paddingBottom: gs.sectionSpacing,
          marginBottom: gs.sectionSpacing,
          borderBottom: `1px dashed ${gs.themeColor}66`,
        }}
      >
        {isFieldVisible(basic, 'avatar') && basic.avatar ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <Avatar src={basic.avatar} size={72} />
          </div>
        ) : null}
        {isFieldVisible(basic, 'title') && basic.title ? (
          <div
            style={{
              textTransform: 'uppercase',
              letterSpacing: 5,
              fontSize: gs.baseFontSize - 1,
              fontWeight: 500,
              color: gs.themeColor,
              marginBottom: 14,
            }}
          >
            {basic.title}
          </div>
        ) : null}
        <div
          style={{
            width: 48,
            borderTop: `1px dashed ${gs.themeColor}`,
            margin: '0 auto 14px',
          }}
        />
        {isFieldVisible(basic, 'name') && basic.name ? (
          <h1
            style={{
              fontFamily: SERIF,
              fontSize: gs.baseFontSize * 2.4,
              fontWeight: 500,
              letterSpacing: 2,
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            {basic.name}
          </h1>
        ) : null}
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
          <ContactRow basic={basic} settings={gs} color={gs.themeColor} />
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
              style={{ marginBottom: gs.sectionSpacing }}
            >
              <h2
                style={{
                  fontFamily: SERIF,
                  fontSize: gs.baseFontSize + 3,
                  fontWeight: 500,
                  letterSpacing: 1,
                  margin: 0,
                  marginBottom: gs.sectionSpacing * 0.5,
                  paddingBottom: 6,
                  color: gs.themeColor,
                  borderBottom: `1px dashed ${gs.themeColor}55`,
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
