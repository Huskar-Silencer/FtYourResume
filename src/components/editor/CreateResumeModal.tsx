import { useState } from 'react';
import { Button, Modal, Segmented } from 'antd';
import { useI18n } from '../../i18n';
import { useLanguageStore } from '../../store/useLanguageStore';
import type { Lang } from '../../store/useLanguageStore';
import type { TemplateId } from '../../types/resume';
import { TEMPLATES } from '../Preview/templates/registry';

export function CreateResumeModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (templateId: TemplateId, lang: Lang) => void;
}) {
  const { tFor } = useI18n();
  const [templateId, setTemplateId] = useState<TemplateId>('classic');
  const [lang, setLang] = useState<Lang>(useLanguageStore.getState().lang);
  const t = tFor(lang);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={t('drafts.newResume')}
      footer={[
        <Button key="cancel" onClick={onClose}>
          {t('header.cancel')}
        </Button>,
        <Button
          key="create"
          type="primary"
          onClick={() => onCreate(templateId, lang)}
        >
          {t('drafts.create')}
        </Button>,
      ]}
      width={600}
    >
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>{t('drafts.selectLanguage')}</div>
        <Segmented
          block
          value={lang}
          onChange={(v) => setLang(v as Lang)}
          options={[
            { value: 'zh', label: '中文' },
            { value: 'en', label: 'English' },
          ]}
        />
      </div>

      <div style={{ fontWeight: 600, marginBottom: 12 }}>{t('drafts.selectTemplate')}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {TEMPLATES.map((tmpl) => {
          const active = templateId === tmpl.id;
          return (
            <div
              key={tmpl.id}
              onClick={() => setTemplateId(tmpl.id as TemplateId)}
              style={{
                border: active ? '2px solid #1677ff' : '1px solid var(--border-strong)',
                borderRadius: 10,
                padding: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: active ? 'var(--active-bg)' : 'var(--card-bg)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontWeight: 600,
                  fontSize: 13,
                  color: active ? '#1677ff' : 'inherit',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: tmpl.color,
                    flexShrink: 0,
                  }}
                />
                {t(`templates.${tmpl.id}.name`)}
              </div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 4, lineHeight: 1.4 }}>
                {t(`templates.${tmpl.id}.desc`)}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
