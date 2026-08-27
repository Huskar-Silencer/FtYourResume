import { Button, Col, Form, Input, Row } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { ListItemCard } from '../shared';
import { MarkdownEditor } from '../MarkdownEditor';
import { DragHandle, SortableList } from '../Sortable';
import { MonthRangePicker } from '../dateInputs';

export function ProjectSection() {
  const resume = useActiveResume();
  const addProject = useResumeStore((s) => s.addProject);
  const updateProject = useResumeStore((s) => s.updateProject);
  const removeProject = useResumeStore((s) => s.removeProject);
  const reorderProjects = useResumeStore((s) => s.reorderProjects);
  const { t } = useI18n();
  const list = resume.projects;

  return (
    <div>
      <SortableList
        items={list}
        onReorder={reorderProjects}
        renderItem={(prj, handleProps) => (
          <ListItemCard
            title={prj.name}
            visible={prj.visible}
            defaultOpen={list.length === 1}
            dragHandle={<DragHandle {...handleProps} />}
            onToggleVisible={() => updateProject({ ...prj, visible: !prj.visible })}
            onDelete={() => removeProject(prj.id)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label={t('project.name')} style={{ marginBottom: 12 }}>
                  <Input
                    value={prj.name}
                    onChange={(e) => updateProject({ ...prj, name: e.target.value })}
                    placeholder={t('project.namePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('project.role')} style={{ marginBottom: 12 }}>
                  <Input
                    value={prj.role}
                    onChange={(e) => updateProject({ ...prj, role: e.target.value })}
                    placeholder={t('project.rolePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('project.date')} style={{ marginBottom: 12 }}>
                  <MonthRangePicker
                    value={prj.date}
                    onChange={(v) => updateProject({ ...prj, date: v })}
                    placeholder={t('project.datePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('project.link')} style={{ marginBottom: 12 }}>
                  <Input
                    value={prj.link}
                    onChange={(e) => updateProject({ ...prj, link: e.target.value })}
                    placeholder={t('project.linkPlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('project.description')} style={{ marginBottom: 0 }}>
                  <MarkdownEditor
                    value={prj.description}
                    onChange={(value) => updateProject({ ...prj, description: value })}
                    rows={5}
                  />
                </Form.Item>
              </Col>
            </Row>
          </ListItemCard>
        )}
      />

      <Button block icon={<PlusOutlined />} onClick={addProject}>
        {t('project.add')}
      </Button>
    </div>
  );
}
