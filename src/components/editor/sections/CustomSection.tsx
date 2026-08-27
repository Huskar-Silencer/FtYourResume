import { Button, Col, Form, Input, Row } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { ListItemCard } from '../shared';
import { MarkdownEditor } from '../MarkdownEditor';
import { DragHandle, SortableList } from '../Sortable';
import { MonthRangePicker } from '../dateInputs';

export function CustomSection({ sectionId }: { sectionId: string }) {
  const resume = useActiveResume();
  const addCustomItem = useResumeStore((s) => s.addCustomItem);
  const updateCustomItem = useResumeStore((s) => s.updateCustomItem);
  const removeCustomItem = useResumeStore((s) => s.removeCustomItem);
  const reorderCustomItems = useResumeStore((s) => s.reorderCustomItems);
  const { t } = useI18n();
  const items = resume.customData[sectionId] ?? [];

  return (
    <div>
      <SortableList
        items={items}
        onReorder={(next) => reorderCustomItems(sectionId, next)}
        renderItem={(item, handleProps) => (
          <ListItemCard
            title={item.title}
            defaultOpen={items.length === 1}
            dragHandle={<DragHandle {...handleProps} />}
            onDelete={() => removeCustomItem(sectionId, item.id)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label={t('customSection.title')} style={{ marginBottom: 12 }}>
                  <Input
                    value={item.title}
                    onChange={(e) => updateCustomItem(sectionId, item.id, { title: e.target.value })}
                    placeholder={t('customSection.titlePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('customSection.subtitle')} style={{ marginBottom: 12 }}>
                  <Input
                    value={item.subtitle}
                    onChange={(e) =>
                      updateCustomItem(sectionId, item.id, { subtitle: e.target.value })
                    }
                    placeholder={t('customSection.subtitlePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('customSection.date')} style={{ marginBottom: 12 }}>
                  <MonthRangePicker
                    value={item.date}
                    onChange={(v) => updateCustomItem(sectionId, item.id, { date: v })}
                    placeholder={t('customSection.datePlaceholder')}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={t('customSection.description')} style={{ marginBottom: 0 }}>
                  <MarkdownEditor
                    value={item.description}
                    onChange={(value) => updateCustomItem(sectionId, item.id, { description: value })}
                    rows={4}
                  />
                </Form.Item>
              </Col>
            </Row>
          </ListItemCard>
        )}
      />

      <Button block icon={<PlusOutlined />} onClick={() => addCustomItem(sectionId)}>
        {t('customSection.add')}
      </Button>
    </div>
  );
}
