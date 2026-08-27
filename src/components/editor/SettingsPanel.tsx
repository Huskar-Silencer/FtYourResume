import { ColorPicker, Divider, Form, Select, Slider, Switch } from 'antd';
import { useActiveResume, useResumeStore } from '../../store/useResumeStore';
import { useI18n } from '../../i18n';
import { FONT_OPTIONS, THEME_COLORS } from '../../types/resume';
import type { TemplateId } from '../../types/resume';
import { TEMPLATES } from '../Preview/templates/registry';

export function SettingsPanel() {
  const resume = useActiveResume();
  const updateGlobalSettings = useResumeStore((s) => s.updateGlobalSettings);
  const { t } = useI18n();
  const gs = resume.globalSettings;

  return (
    <Form layout="vertical">
      <Divider titlePlacement="left" style={{ margin: '0 0 12px' }}>
        {t('settings.template')}
      </Divider>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {TEMPLATES.map((tmpl) => {
          const active = gs.template === tmpl.id;
          return (
            <div
              key={tmpl.id}
              onClick={() =>
                updateGlobalSettings({ template: tmpl.id as TemplateId, themeColor: tmpl.color })
              }
              style={{
                border: active ? '2px solid #1677ff' : '1px solid var(--border-strong)',
                borderRadius: 8,
                padding: '10px 12px',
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
              <div style={{ fontSize: 11, color: '#999', marginTop: 2 }}>
                {t(`templates.${tmpl.id}.desc`)}
              </div>
            </div>
          );
        })}
      </div>

      <Divider titlePlacement="left">{t('settings.theme')}</Divider>
      <Form.Item label={t('settings.themeColor')}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {THEME_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => updateGlobalSettings({ themeColor: c })}
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: c,
                border: gs.themeColor === c ? '2px solid #1677ff' : '1px solid var(--border-strong)',
                cursor: 'pointer',
                padding: 0,
                boxShadow: gs.themeColor === c ? '0 0 0 2px rgba(22,119,255,0.2)' : 'none',
              }}
            />
          ))}
        </div>
        <ColorPicker
          value={gs.themeColor}
          onChange={(color) => updateGlobalSettings({ themeColor: color.toHexString() })}
          showText
        />
      </Form.Item>

      <Form.Item label={t('settings.font')}>
        <Select
          value={gs.fontFamily ?? 'default'}
          onChange={(v) => updateGlobalSettings({ fontFamily: v })}
          options={FONT_OPTIONS.map((f) => ({ value: f.value, label: t(`fonts.${f.value}`) }))}
        />
      </Form.Item>

      <Divider titlePlacement="left">{t('settings.fontSize')}</Divider>
      <Form.Item label={`${t('settings.fontSize')}：${gs.baseFontSize}px`}>
        <Slider
          min={12}
          max={20}
          value={gs.baseFontSize}
          onChange={(v) => updateGlobalSettings({ baseFontSize: v })}
        />
      </Form.Item>

      <Form.Item label={`${t('settings.lineHeight')}：${gs.lineHeight.toFixed(1)}`}>
        <Slider
          min={1.2}
          max={2}
          step={0.1}
          value={gs.lineHeight}
          onChange={(v) => updateGlobalSettings({ lineHeight: v })}
        />
      </Form.Item>

      <Divider titlePlacement="left">{t('settings.spacing')}</Divider>
      <Form.Item label={`${t('settings.pagePadding')}：${gs.pagePadding}px`}>
        <Slider
          min={16}
          max={64}
          value={gs.pagePadding}
          onChange={(v) => updateGlobalSettings({ pagePadding: v })}
        />
      </Form.Item>

      <Form.Item label={`${t('settings.sectionSpacing')}：${gs.sectionSpacing}px`}>
        <Slider
          min={0}
          max={80}
          value={gs.sectionSpacing}
          onChange={(v) => updateGlobalSettings({ sectionSpacing: v })}
        />
      </Form.Item>

      <Form.Item label={`${t('settings.paragraphSpacing')}：${gs.paragraphSpacing}px`}>
        <Slider
          min={0}
          max={40}
          value={gs.paragraphSpacing}
          onChange={(v) => updateGlobalSettings({ paragraphSpacing: v })}
        />
      </Form.Item>

      <Divider titlePlacement="left">{t('settings.mode')}</Divider>
      <Form.Item label={t('settings.autoOnePage')}>
        <Switch
          checked={gs.autoOnePage}
          onChange={(v) => updateGlobalSettings({ autoOnePage: v })}
        />
        <div style={{ color: '#999', fontSize: 12, marginTop: 6 }}>
          {t('settings.autoOnePageHint')}
        </div>
      </Form.Item>
    </Form>
  );
}
