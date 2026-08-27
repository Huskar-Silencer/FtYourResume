import { Button, Col, Form, Input, Row } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { ListItemCard } from '../shared';
import { MarkdownEditor } from '../MarkdownEditor';
import { DragHandle, SortableList } from '../Sortable';
import { MonthPicker } from '../dateInputs';

export function EducationSection() {
  const resume = useActiveResume();
  const addEducation = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);
  const reorderEducation = useResumeStore((s) => s.reorderEducation);
  const { t } = useI18n();
  const list = resume.education;

  return (
    <div>
      <SortableList
        items={list}
        onReorder={reorderEducation}
        renderItem={(edu, handleProps) => (
          <ListItemCard
            title={edu.school}
            visible={edu.visible}
            defaultOpen={list.length === 1}
            dragHandle={<DragHandle {...handleProps} />}
            onToggleVisible={() => updateEducation({ ...edu, visible: !edu.visible })}
            onDelete={() => removeEducation(edu.id)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label={t('education.school')} style={{ marginBottom: 12 }}>
                  <Input
                    value={edu.school}
                    onChange={(e) => updateEducation({ ...edu, school: e.target.value })}
                    placeholder={t('education.schoolPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('education.major')} style={{ marginBottom: 12 }}>
                  <Input
                    value={edu.major}
                    onChange={(e) => updateEducation({ ...edu, major: e.target.value })}
                    placeholder={t('education.majorPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('education.degree')} style={{ marginBottom: 12 }}>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateEducation({ ...edu, degree: e.target.value })}
                    placeholder={t('education.degreePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('education.startDate')} style={{ marginBottom: 12 }}>
                  <MonthPicker
                    value={edu.startDate}
                    onChange={(v) => updateEducation({ ...edu, startDate: v })}
                    placeholder={t('education.startPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('education.endDate')} style={{ marginBottom: 12 }}>
                  <MonthPicker
                    value={edu.endDate}
                    onChange={(v) => updateEducation({ ...edu, endDate: v })}
                    placeholder={t('education.endPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('education.description')} style={{ marginBottom: 0 }}>
                  <MarkdownEditor
                    value={edu.description}
                    onChange={(value) => updateEducation({ ...edu, description: value })}
                    rows={4}
                  />
                </Form.Item>
              </Col>
            </Row>
          </ListItemCard>
        )}
      />

      <Button block icon={<PlusOutlined />} onClick={addEducation}>
        {t('education.add')}
      </Button>
    </div>
  );
}
