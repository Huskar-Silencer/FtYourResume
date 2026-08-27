import { Button, Space, Tooltip } from 'antd';
import { motion } from 'framer-motion';
import { DeleteOutlined, EyeInvisibleOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { useActiveResume, useResumeStore } from '../../store/useResumeStore';
import { useI18n } from '../../i18n';
import { getDefaultSectionIcon } from '../../types/resume';
import { DragHandle, SortableList } from './Sortable';

export function SectionMenu() {
  const resume = useActiveResume();
  const setActiveSection = useResumeStore((s) => s.setActiveSection);
  const toggleSectionVisibility = useResumeStore((s) => s.toggleSectionVisibility);
  const reorderSections = useResumeStore((s) => s.reorderSections);
  const addCustomSection = useResumeStore((s) => s.addCustomSection);
  const removeCustomSection = useResumeStore((s) => s.removeCustomSection);
  const { t } = useI18n();

  const sections = [...resume.menuSections].sort((a, b) => a.order - b.order);

  return (
    <div>
      <SortableList
        items={sections}
        onReorder={reorderSections}
        renderItem={(section, handleProps) => {
          const active = section.id === resume.activeSection;
          const icon = section.icon || getDefaultSectionIcon(section.id);
          return (
            <motion.div
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveSection(section.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: '8px 10px',
                borderRadius: 8,
                cursor: 'pointer',
                marginBottom: 6,
                transition: 'all 0.2s ease',
                background: active ? 'var(--active-bg)' : 'var(--card-bg)',
                border: active ? '1px solid var(--active-border)' : '1px solid var(--border-color)',
                color: active ? '#1677ff' : 'var(--editor-text)',
              }}
            >
              <DragHandle {...handleProps} />
              <span
                style={{
                  flex: 1,
                  fontSize: 15,
                  fontWeight: active ? 600 : 400,
                  opacity: section.enabled ? 1 : 0.4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 17 }}>{icon}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {section.title}
                </span>
              </span>
              <Space size={2} onClick={(e) => e.stopPropagation()}>
                <Tooltip title={section.enabled ? t('sectionMenu.hide') : t('sectionMenu.show')}>
                  <Button
                    type="text"
                    size="small"
                    icon={section.enabled ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                    onClick={() => toggleSectionVisibility(section.id)}
                  />
                </Tooltip>
                {section.id.startsWith('custom') ? (
                  <Tooltip title={t('sectionMenu.deleteSection')}>
                    <Button
                      type="text"
                      size="small"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => removeCustomSection(section.id)}
                    />
                  </Tooltip>
                ) : null}
              </Space>
            </motion.div>
          );
        }}
      />

      <Button block icon={<PlusOutlined />} style={{ marginTop: 12 }} type="dashed" onClick={addCustomSection}>
        {t('sectionMenu.addCustomSection')}
      </Button>
    </div>
  );
}
