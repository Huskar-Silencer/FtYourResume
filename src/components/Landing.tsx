import { Button, Typography } from 'antd';
import { motion } from 'framer-motion';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  DownloadOutlined,
  DragOutlined,
  EyeOutlined,
  FileTextOutlined,
  GlobalOutlined,
  MoonOutlined,
  SaveOutlined,
  SunOutlined,
  ThunderboltOutlined,
  TranslationOutlined,
} from '@ant-design/icons';
import { useI18n } from '../i18n';
import { useThemeStore } from '../store/useThemeStore';
import { useLanguageStore } from '../store/useLanguageStore';

const features = [
  { icon: AppstoreOutlined, titleKey: 'landing.fTemplatesTitle', descKey: 'landing.fTemplatesDesc' },
  { icon: EyeOutlined, titleKey: 'landing.fPreviewTitle', descKey: 'landing.fPreviewDesc' },
  { icon: DragOutlined, titleKey: 'landing.fDragTitle', descKey: 'landing.fDragDesc' },
  { icon: DownloadOutlined, titleKey: 'landing.fExportTitle', descKey: 'landing.fExportDesc' },
  { icon: SaveOutlined, titleKey: 'landing.fAutosaveTitle', descKey: 'landing.fAutosaveDesc' },
  { icon: TranslationOutlined, titleKey: 'landing.fI18nTitle', descKey: 'landing.fI18nDesc' },
];

export function Landing({ onStart }: { onStart: () => void }) {
  const { t, lang } = useI18n();
  const mode = useThemeStore((s) => s.mode);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const toggleLang = useLanguageStore((s) => s.toggle);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--app-bg)',
        color: 'var(--editor-text)',
        overflowY: 'auto',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '16px 32px',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <FileTextOutlined style={{ fontSize: 22, color: '#1677ff' }} />
        <Typography.Text strong style={{ fontSize: 18, whiteSpace: 'nowrap' }}>
          {t('header.title')}
        </Typography.Text>
        <div style={{ flex: 1 }} />
        <Button icon={<GlobalOutlined />} onClick={toggleLang}>
          {lang === 'zh' ? 'EN' : '中'}
        </Button>
        <Button icon={mode === 'light' ? <MoonOutlined /> : <SunOutlined />} onClick={toggleTheme} />
        <Button type="primary" onClick={onStart}>
          {t('landing.enterEditor')}
        </Button>
      </header>

      <section
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '96px 24px',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -80,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 600,
            height: 400,
            background: 'radial-gradient(circle, rgba(22,119,255,0.12), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ position: 'relative', maxWidth: 820 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'var(--active-bg)',
              color: '#1677ff',
              fontSize: 14,
              marginBottom: 28,
            }}
          >
            <ThunderboltOutlined />
            {t('landing.badge')}
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: 0.5,
            }}
          >
            {t('landing.title')}
          </h1>
          <p
            style={{
              fontSize: 20,
              color: '#999',
              margin: '24px 0 44px',
              maxWidth: 640,
              lineHeight: 1.6,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            {t('landing.subtitle')}
          </p>
          <Button
            type="primary"
            size="large"
            onClick={onStart}
            style={{ height: 52, padding: '0 36px', fontSize: 17, borderRadius: 12 }}
          >
            {t('landing.cta')}
            <ArrowRightOutlined />
          </Button>
        </motion.div>
      </section>

      <section style={{ padding: '0 24px 96px', maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 700, margin: '0 0 8px' }}>
            {t('landing.featuresTitle')}
          </h2>
          <p style={{ textAlign: 'center', color: '#999', margin: '0 0 48px' }}>
            {t('landing.featuresSubtitle')}
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20,
          }}
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 16,
                  padding: 28,
                  background: 'var(--card-bg)',
                }}
              >
                <Icon style={{ fontSize: 28, color: '#1677ff' }} />
                <h3 style={{ fontSize: 18, fontWeight: 600, margin: '16px 0 8px' }}>{t(f.titleKey)}</h3>
                <p style={{ color: '#999', margin: 0, lineHeight: 1.6 }}>{t(f.descKey)}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <footer
        style={{
          textAlign: 'center',
          padding: '24px',
          borderTop: '1px solid var(--border-color)',
          color: '#999',
          fontSize: 14,
        }}
      >
        {t('landing.footer')}
      </footer>
    </div>
  );
}
