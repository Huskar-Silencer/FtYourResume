import { Button, Col, Form, Input, Row } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { ListItemCard } from '../shared';
import { MarkdownEditor } from '../MarkdownEditor';
import { DragHandle, SortableList } from '../Sortable';
import { MonthRangePicker } from '../dateInputs';

export function ExperienceSection() {
  const resume = useActiveResume();
  const addExperience = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);
  const reorderExperience = useResumeStore((s) => s.reorderExperience);
  const { t } = useI18n();
  const list = resume.experience;

  return (
    <div>
      <SortableList
        items={list}
        onReorder={reorderExperience}
        renderItem={(exp, handleProps) => (
          <ListItemCard
            title={exp.company}
            visible={exp.visible}
            defaultOpen={list.length === 1}
            dragHandle={<DragHandle {...handleProps} />}
            onToggleVisible={() => updateExperience({ ...exp, visible: !exp.visible })}
            onDelete={() => removeExperience(exp.id)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label={t('experience.company')} style={{ marginBottom: 12 }}>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience({ ...exp, company: e.target.value })}
                    placeholder={t('experience.companyPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('experience.position')} style={{ marginBottom: 12 }}>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateExperience({ ...exp, position: e.target.value })}
                    placeholder={t('experience.positionPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('experience.date')} style={{ marginBottom: 12 }}>
                  <MonthRangePicker
                    value={exp.date}
                    onChange={(v) => updateExperience({ ...exp, date: v })}
                    placeholder={t('experience.datePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('experience.details')} style={{ marginBottom: 0 }}>
                  <MarkdownEditor
                    value={exp.details}
                    onChange={(value) => updateExperience({ ...exp, details: value })}
                    rows={5}
                  />
                </Form.Item>
              </Col>
            </Row>
          </ListItemCard>
        )}
      />

      <Button block icon={<PlusOutlined />} onClick={addExperience}>
        {t('experience.add')}
      </Button>
    </div>
  );
}
