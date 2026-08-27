import { Form } from 'antd';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { MarkdownEditor } from '../MarkdownEditor';

export function SkillSection() {
  const resume = useActiveResume();
  const setSkills = useResumeStore((s) => s.setSkills);
  const { t } = useI18n();

  return (
    <Form layout="vertical">
      <Form.Item label={t('skills.label')} style={{ marginBottom: 0 }}>
        <MarkdownEditor value={resume.skills} onChange={setSkills} rows={8} />
      </Form.Item>
    </Form>
  );
}
