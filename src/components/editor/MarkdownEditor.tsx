import { useState } from 'react';
import { Input, Segmented } from 'antd';
import { MarkdownContent } from '../Markdown';
import { useI18n } from '../../i18n';

export function MarkdownEditor({
  value,
  onChange,
  rows = 5,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const { t } = useI18n();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
        <Segmented
          size="small"
          value={mode}
          onChange={(v) => setMode(v as 'edit' | 'preview')}
          options={[
            { value: 'edit', label: t('markdown.edit') },
            { value: 'preview', label: t('markdown.preview') },
          ]}
        />
      </div>
      {mode === 'edit' ? (
        <Input.TextArea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder ?? t('markdown.placeholder')}
        />
      ) : (
        <div
          style={{
            border: '1px solid var(--border-strong)',
            borderRadius: 6,
            padding: '8px 12px',
            minHeight: rows * 22,
            background: 'var(--card-header-bg)',
          }}
        >
          {value.trim() ? (
            <MarkdownContent>{value}</MarkdownContent>
          ) : (
            <span style={{ color: '#999' }}>{t('markdown.empty')}</span>
          )}
        </div>
      )}
    </div>
  );
}
