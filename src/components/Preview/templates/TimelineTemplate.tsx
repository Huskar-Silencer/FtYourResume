import type { ReactNode } from 'react';
import type {
  CustomItem,
  Education,
  Experience,
  GlobalSettings,
  Project,
  ResumeData,
} from '../../../types/resume';
import { isFieldVisible } from '../../../types/resume';
import { MarkdownContent } from '../../Markdown';
import { Avatar, ContactRow, SelfEvaluationSection, SkillSection } from './shared';

function TimelineItem({
  title,
  subtitle,
  date,
  text,
  settings,
  isLast,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  text?: string;
  settings: GlobalSettings;
  isLast?: boolean;
}) {
  return (
    <div style={{ display: 'flex', position: 'relative' }}>
      <div style={{ position: 'relative', width: 20, flexShrink: 0 }}>
        <span
          style={{
            position: 'absolute',
            top: 5,
            left: 6,
            width: 9,
            height: 9,
            borderRadius: '50%',
            background: settings.themeColor,
          }}
        />
        {!isLast ? (
          <span
            style={{
              position: 'absolute',
              top: 18,
              bottom: 0,
              left: 10,
              width: 2,
              background: settings.themeColor,
              opacity: 0.3,
            }}
          />
        ) : null}
      </div>
      <div
        style={{
          flex: 1,
          paddingLeft: 14,
          paddingBottom: settings.paragraphSpacing + 10,
          minWidth: 0,
        }}
      >
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}
        >
          <span style={{ fontSize: settings.baseFontSize, fontWeight: 600 }}>
            {title}
            {subtitle ? (
              <span style={{ fontWeight: 400, opacity: 0.7, marginLeft: 8 }}>{subtitle}</span>
            ) : null}
          </span>
          {date ? (
            <span style={{ fontSize: settings.baseFontSize - 1, opacity: 0.6, whiteSpace: 'nowrap' }}>
              {date}
            </span>
          ) : null}
        </div>
        {text ? (
          <div style={{ marginTop: 4, fontSize: settings.baseFontSize, lineHeight: settings.lineHeight }}>
            <MarkdownContent>{text}</MarkdownContent>
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface TimelineListProps<T extends { id: string }> {
  items: T[];
  settings: GlobalSettings;
  render: (item: T, isLast: boolean) => ReactNode;
}

function TimelineList<T extends { id: string }>({ items, render }: TimelineListProps<T>) {
  if (items.length === 0) return null;
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.id}>{render(item, i === items.length - 1)}</div>
      ))}
    </div>
  );
}

export function TimelineTemplate({ data }: { data: ResumeData }) {
  const { basic, globalSettings: gs, menuSections } = data;
  const sections = menuSections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

  const titleStyle: React.CSSProperties = {
    margin: 0,
    paddingBottom: 6,
    marginBottom: gs.sectionSpacing * 0.5,
    fontSize: gs.baseFontSize + 2,
    fontWeight: 700,
    color: gs.themeColor,
    borderBottom: `2px solid ${gs.themeColor}`,
  };

  const renderContent = (sectionId: string) => {
    switch (sectionId) {
      case 'education':
        return (
          <TimelineList<Education>
            items={data.education.filter((e) => e.visible)}
            settings={gs}
            render={(e, isLast) => (
              <TimelineItem
                title={e.school}
                subtitle={[e.major, e.degree].filter(Boolean).join(' · ')}
                date={`${e.startDate} - ${e.endDate}`}
                text={e.description}
                settings={gs}
                isLast={isLast}
              />
            )}
          />
        );
      case 'experience':
        return (
          <TimelineList<Experience>
            items={data.experience.filter((e) => e.visible)}
            settings={gs}
            render={(e, isLast) => (
              <TimelineItem
                title={e.company}
                subtitle={e.position}
                date={e.date}
                text={e.details}
                settings={gs}
                isLast={isLast}
              />
            )}
          />
        );
      case 'projects':
        return (
          <TimelineList<Project>
            items={data.projects.filter((p) => p.visible)}
            settings={gs}
            render={(p, isLast) => (
              <TimelineItem
                title={p.name}
                subtitle={p.role}
                date={p.date}
                text={p.description}
                settings={gs}
                isLast={isLast}
              />
            )}
          />
        );
      case 'skills':
        return <SkillSection skills={data.skills} settings={gs} />;
      case 'selfEvaluation':
        return <SelfEvaluationSection content={data.selfEvaluation} settings={gs} />;
      default:
        return (
          <TimelineList<CustomItem>
            items={data.customData[sectionId] ?? []}
            settings={gs}
            render={(c, isLast) => (
              <TimelineItem
                title={c.title}
                subtitle={c.subtitle}
                date={c.date}
                text={c.description}
                settings={gs}
                isLast={isLast}
              />
            )}
          />
        );
    }
  };

  return (
    <div style={{ color: '#1f1f1f' }}>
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
              <h2 style={titleStyle}>{section.title}</h2>
              {content}
            </section>
          );
        })}
    </div>
  );
}
