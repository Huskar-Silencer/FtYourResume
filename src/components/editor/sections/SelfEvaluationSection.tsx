import { Form } from 'antd';
import { useActiveResume, useResumeStore } from '../../../store/useResumeStore';
import { useI18n } from '../../../i18n';
import { MarkdownEditor } from '../MarkdownEditor';

export function SelfEvaluationSection() {
  const resume = useActiveResume();
  const setSelfEvaluation = useResumeStore((s) => s.setSelfEvaluation);
  const { t } = useI18n();

  return (
    <Form layout="vertical">
      <Form.Item label={t('selfEvaluation.label')} style={{ marginBottom: 0 }}>
        <MarkdownEditor
          value={resume.selfEvaluation}
          onChange={setSelfEvaluation}
          rows={8}
          placeholder={t('selfEvaluation.placeholder')}
        />
      </Form.Item>
    </Form>
  );
}
