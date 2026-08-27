import { App, Button, Empty, Modal, Popconfirm, Space, Typography, Upload } from 'antd';
import {
  CopyOutlined,
  DeleteOutlined,
  FileTextOutlined,
  ImportOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useResumeStore } from '../../store/useResumeStore';
import { useI18n } from '../../i18n';
import { parseImportedResume } from '../../utils/import';
import { getTemplate } from '../Preview/templates/registry';

export function DraftsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { message } = App.useApp();
  const { t, lang } = useI18n();
  const resumes = useResumeStore((s) => s.resumes);
  const activeResumeId = useResumeStore((s) => s.activeResumeId);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const createResume = useResumeStore((s) => s.createResume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const importResume = useResumeStore((s) => s.importResume);

  const list = Object.values(resumes).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const resume = parseImportedResume(reader.result as string, lang);
      if (resume) {
        importResume(resume);
        message.success(t('drafts.importSuccess'));
        onClose();
      } else {
        message.error(t('drafts.importError'));
      }
    };
    reader.onerror = () => message.error(t('drafts.readError'));
    reader.readAsText(file);
    return false;
  };

  return (
    <Modal open={open} onCancel={onClose} footer={null} title={t('drafts.title')} width={560}>
      <Space style={{ width: '100%', marginBottom: 12 }}>
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          onClick={() => {
            createResume();
            onClose();
          }}
          style={{ flex: 1 }}
        >
          {t('drafts.newResume')}
        </Button>
        <Upload
          accept=".json,application/json"
          showUploadList={false}
          beforeUpload={handleImport}
        >
          <Button icon={<ImportOutlined />}>{t('drafts.importJson')}</Button>
        </Upload>
      </Space>

      {list.length === 0 ? (
        <Empty description={t('drafts.empty')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {list.map((r) => {
            const active = r.id === activeResumeId;
            const templateName = t(`templates.${getTemplate(r.globalSettings.template).id}.name`);
            return (
              <div
                key={r.id}
                onClick={() => {
                  setActiveResume(r.id);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--active-border)' : '1px solid var(--border-color)',
                  background: active ? 'var(--active-bg)' : 'var(--card-bg)',
                }}
              >
                <FileTextOutlined style={{ fontSize: 20, color: active ? '#1677ff' : '#8c8c8c' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Typography.Text strong ellipsis style={{ display: 'block' }}>
                    {r.title || t('itemCard.untitled')}
                  </Typography.Text>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {templateName} · {t('drafts.updatedAt')} {dayjs(r.updatedAt).format('YYYY-MM-DD HH:mm')}
                  </Typography.Text>
                </div>
                <Space size={2} onClick={(e) => e.stopPropagation()}>
                  <Button
                    type="text"
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => duplicateResume(r.id)}
                  />
                  <Popconfirm
                    title={t('drafts.deleteConfirm')}
                    onConfirm={() => deleteResume(r.id)}
                    okText={t('drafts.delete')}
                    cancelText={t('header.cancel')}
                  >
                    <Button type="text" size="small" danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </Space>
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
