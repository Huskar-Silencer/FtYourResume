import type { ReactNode } from 'react';
import { AutoComplete, Button, Divider, Form, Input, Upload } from 'antd';
import { DeleteOutlined, EyeInvisibleOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { isFieldVisible } from '../../../types/resume';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { generateId } from '../../../utils/uuid';
import { MonthPicker } from '../dateInputs';

export function BasicSection() {
  const resume = useActiveResume();
  const updateBasicInfo = useResumeStore((s) => s.updateBasicInfo);
  const { t } = useI18n();
  const basic = resume.basic;

  const employmentOptions = Array.from({ length: 5 }, (_, i) => ({
    value: t(`basic.statusOptions.${i}`),
  }));

  const visible = (field: string) => isFieldVisible(basic, field);
  const toggle = (field: string) =>
    updateBasicInfo({
      fieldVisibility: { ...basic.fieldVisibility, [field]: !visible(field) },
    });

  const field = (key: string, label: string, input: ReactNode) => (
    <div key={key} style={{ opacity: visible(key) ? 1 : 0.45, transition: 'opacity 0.2s' }}>
      <Form.Item
        label={
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <span>{label}</span>
            <Button
              type="text"
              size="small"
              icon={visible(key) ? <EyeOutlined /> : <EyeInvisibleOutlined />}
              onClick={() => toggle(key)}
            />
          </div>
        }
        style={{ marginBottom: 16 }}
      >
        {input}
      </Form.Item>
    </div>
  );

  return (
    <Form layout="vertical">
      {field(
        'name',
        t('basic.name'),
        <Input
          value={basic.name}
          onChange={(e) => updateBasicInfo({ name: e.target.value })}
          placeholder={t('basic.namePlaceholder')}
        />,
      )}

      {field(
        'title',
        t('basic.title'),
        <Input
          value={basic.title}
          onChange={(e) => updateBasicInfo({ title: e.target.value })}
          placeholder={t('basic.titlePlaceholder')}
        />,
      )}

      {field(
        'employmentStatus',
        t('basic.employmentStatus'),
        <AutoComplete
          value={basic.employmentStatus ?? ''}
          onChange={(v) => updateBasicInfo({ employmentStatus: v })}
          options={employmentOptions}
          placeholder={t('basic.statusPlaceholder')}
        />,
      )}

      {field(
        'birthDate',
        t('basic.birthDate'),
        <MonthPicker
          value={basic.birthDate ?? ''}
          onChange={(v) => updateBasicInfo({ birthDate: v })}
          placeholder={t('basic.birthPlaceholder')}
        />,
      )}

      {field(
        'email',
        t('basic.email'),
        <Input
          value={basic.email}
          onChange={(e) => updateBasicInfo({ email: e.target.value })}
          placeholder={t('basic.emailPlaceholder')}
        />,
      )}

      {field(
        'phone',
        t('basic.phone'),
        <Input
          value={basic.phone}
          onChange={(e) => updateBasicInfo({ phone: e.target.value })}
          placeholder={t('basic.phonePlaceholder')}
        />,
      )}

      {field(
        'location',
        t('basic.location'),
        <Input
          value={basic.location}
          onChange={(e) => updateBasicInfo({ location: e.target.value })}
          placeholder={t('basic.locationPlaceholder')}
        />,
      )}

      {field(
        'weixin',
        t('basic.weixin'),
        <Input
          value={basic.weixin ?? ''}
          onChange={(e) => updateBasicInfo({ weixin: e.target.value })}
          placeholder={t('basic.weixinPlaceholder')}
        />,
      )}

      {field(
        'website',
        t('basic.website'),
        <Input
          value={basic.website}
          onChange={(e) => updateBasicInfo({ website: e.target.value })}
          placeholder={t('basic.websitePlaceholder')}
        />,
      )}

      {field(
        'github',
        t('basic.github'),
        <Input
          value={basic.github}
          onChange={(e) => updateBasicInfo({ github: e.target.value })}
          placeholder={t('basic.githubPlaceholder')}
        />,
      )}

      {field(
        'linkedin',
        t('basic.linkedin'),
        <Input
          value={basic.linkedin ?? ''}
          onChange={(e) => updateBasicInfo({ linkedin: e.target.value })}
          placeholder={t('basic.linkedinPlaceholder')}
        />,
      )}

      {field(
        'avatar',
        t('basic.avatar'),
        <Upload
          listType="picture-card"
          showUploadList={false}
          accept="image/*"
          beforeUpload={(file) => {
            const reader = new FileReader();
            reader.onload = () => updateBasicInfo({ avatar: reader.result as string });
            reader.readAsDataURL(file);
            return false;
          }}
        >
          {basic.avatar ? (
            <img src={basic.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>{t('basic.upload')}</div>
            </div>
          )}
        </Upload>,
      )}

      <Divider titlePlacement="left">{t('basic.customFields')}</Divider>

      {(basic.customFields ?? []).map((cf) => {
        const cfVisible = cf.visible !== false;
        return (
          <div
            key={cf.id}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              marginBottom: 12,
              opacity: cfVisible ? 1 : 0.45,
              transition: 'opacity 0.2s',
            }}
          >
            <Input
              value={cf.label}
              onChange={(e) =>
                updateBasicInfo({
                  customFields: (basic.customFields ?? []).map((f) =>
                    f.id === cf.id ? { ...f, label: e.target.value } : f,
                  ),
                })
              }
              placeholder={t('basic.fieldName')}
              style={{ flex: '0 0 30%' }}
            />
            <Input
              value={cf.value}
              onChange={(e) =>
                updateBasicInfo({
                  customFields: (basic.customFields ?? []).map((f) =>
                    f.id === cf.id ? { ...f, value: e.target.value } : f,
                  ),
                })
              }
              placeholder={t('basic.fieldValue')}
              style={{ flex: 1 }}
            />
            <Button
              type="text"
              size="small"
              icon={cfVisible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
              onClick={() =>
                updateBasicInfo({
                  customFields: (basic.customFields ?? []).map((f) =>
                    f.id === cf.id ? { ...f, visible: !cfVisible } : f,
                  ),
                })
              }
            />
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() =>
                updateBasicInfo({
                  customFields: (basic.customFields ?? []).filter((f) => f.id !== cf.id),
                })
              }
            />
          </div>
        );
      })}

      <Button
        block
        type="dashed"
        icon={<PlusOutlined />}
        onClick={() =>
          updateBasicInfo({
            customFields: [
              ...(basic.customFields ?? []),
              { id: generateId('cf-'), label: '', value: '', visible: true },
            ],
          })
        }
      >
        {t('basic.addCustomField')}
      </Button>
    </Form>
  );
}
