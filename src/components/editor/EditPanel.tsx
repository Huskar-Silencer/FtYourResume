import { AnimatePresence, motion } from 'framer-motion';
import { useActiveResume } from '../../store/useResumeStore';
import { BasicSection } from './sections/BasicSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectSection } from './sections/ProjectSection';
import { SkillSection } from './sections/SkillSection';
import { SelfEvaluationSection } from './sections/SelfEvaluationSection';
import { CustomSection } from './sections/CustomSection';

export function EditPanel() {
  const activeSection = useActiveResume().activeSection;

  const render = () => {
    switch (activeSection) {
      case 'education':
        return <EducationSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'projects':
        return <ProjectSection />;
      case 'skills':
        return <SkillSection />;
      case 'selfEvaluation':
        return <SelfEvaluationSection />;
      case 'basic':
        return <BasicSection />;
      default:
        if (activeSection.startsWith('custom')) {
          return <CustomSection sectionId={activeSection} />;
        }
        return <BasicSection />;
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -18 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        style={{ padding: 16 }}
      >
        {render()}
      </motion.div>
    </AnimatePresence>
  );
}
