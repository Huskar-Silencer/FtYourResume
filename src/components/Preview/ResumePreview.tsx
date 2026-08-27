import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FONT_FAMILY_MAP } from '../../types/resume';
import { useActiveResume, useResumeStore } from '../../store/useResumeStore';
import { useI18n } from '../../i18n';
import { getTemplate } from './templates/registry';
import './preview.css';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;
const SCROLL_PADDING_X = 24;
const MIN_SCALE = 0.3;
const MIN_AUTO_SCALE = 0.9;
const PAGE_TOLERANCE_PX = 16;

export function ResumePreview() {
  const resume = useActiveResume();
  const setActiveSection = useResumeStore((s) => s.setActiveSection);
  const { t } = useI18n();
  const gs = resume.globalSettings;

  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(0);
  const [pageHeight, setPageHeight] = useState(A4_HEIGHT);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth - SCROLL_PADDING_X * 2;
      setScale(Math.max(MIN_SCALE, Math.min(1, width / A4_WIDTH)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const update = () => setContentHeight(el.clientHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    const update = () => setPageHeight(Math.max(A4_HEIGHT, el.offsetHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fontFamily = FONT_FAMILY_MAP[gs.fontFamily] ?? FONT_FAMILY_MAP.default;
  const TemplateComponent = getTemplate(gs.template).Component;

  const availableHeight = A4_HEIGHT - 2 * gs.pagePadding;
  const actualContentHeight = contentHeight;

  let scaleFactor = 1;
  let isScaled = false;
  let cannotFit = false;
  if (gs.autoOnePage && actualContentHeight > availableHeight) {
    const idealScale = availableHeight / actualContentHeight;
    if (idealScale >= MIN_AUTO_SCALE) {
      scaleFactor = idealScale;
      isScaled = true;
    } else {
      scaleFactor = MIN_AUTO_SCALE;
      isScaled = true;
      cannotFit = true;
    }
  }

  const contentPerPage = isScaled ? availableHeight / scaleFactor : availableHeight;
  const pageCount =
    (isScaled && !cannotFit) || actualContentHeight <= 0
      ? 1
      : Math.max(
          1,
          Math.ceil((actualContentHeight - PAGE_TOLERANCE_PX) / contentPerPage),
        );
  const breakCount = pageCount - 1;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const sectionEl = target.closest<HTMLElement>('[data-section-id]');
    if (!sectionEl) return;
    const id = sectionEl.dataset.sectionId;
    if (id && id !== resume.activeSection) {
      setActiveSection(id);
    }
  };

  return (
    <div ref={containerRef} className="resume-preview-scroll">
      <AnimatePresence>
        {pageCount > 1 ? (
          <motion.div
            key="page-count"
            className="resume-page-count"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {t('preview.pages', { count: pageCount })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        className="resume-preview-scale"
        style={{ width: A4_WIDTH * scale }}
        animate={{ height: pageHeight * scale }}
        transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      >
        <div
          ref={pageRef}
          className="resume-page"
          onClick={handleClick}
          style={{
            width: A4_WIDTH,
            minHeight: A4_HEIGHT,
            transform: `scale(${scale})`,
            fontFamily,
            fontSize: gs.baseFontSize,
            lineHeight: gs.lineHeight,
          }}
        >
          <div
            aria-hidden
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: A4_WIDTH,
              padding: gs.pagePadding,
              visibility: 'hidden',
              pointerEvents: 'none',
            }}
          >
            <div ref={measureRef}>
              <TemplateComponent data={resume} />
            </div>
          </div>

          <motion.div
            layout
            transition={{ layout: { duration: 0.25, ease: 'easeInOut' } }}
          >
            <div
              id="resume-print-content"
              style={{
                padding: gs.pagePadding,
                position: 'relative',
                transformOrigin: 'top left',
                ...(isScaled
                  ? { transform: `scale(${scaleFactor})`, width: `${100 / scaleFactor}%` }
                  : {}),
              }}
            >
              <TemplateComponent data={resume} />

              {breakCount > 0
                ? Array.from({ length: breakCount }, (_, i) => {
                    const n = i + 1;
                    const top = gs.pagePadding + n * contentPerPage;
                    return (
                      <div key={n} className="page-break-line" style={{ top }}>
                        <span
                          className="page-break-label"
                          style={{
                            transform: `scale(${1 / (scale * scaleFactor)})`,
                            transformOrigin: 'right top',
                          }}
                        >
                          {t('preview.pageEnd', { n })}
                        </span>
                      </div>
                    );
                  })
                : null}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
