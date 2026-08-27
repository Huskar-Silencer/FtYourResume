import { useEffect, useState } from 'react';
import { App as AntApp, ConfigProvider, theme as antdTheme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';
import { useThemeStore } from './store/useThemeStore';
import { useLanguageStore } from './store/useLanguageStore';
import { Landing } from './components/Landing';
import ResumeEditor from './components/ResumeEditor';

function App() {
  const mode = useThemeStore((s) => s.mode);
  const lang = useLanguageStore((s) => s.lang);
  const [view, setView] = useState<'landing' | 'editor'>('landing');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <ConfigProvider
      locale={lang === 'en' ? enUS : zhCN}
      theme={{
        algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: { fontSize: 15 },
      }}
    >
      <AntApp>
        {view === 'landing' ? (
          <Landing onStart={() => setView('editor')} />
        ) : (
          <ResumeEditor onBackHome={() => setView('landing')} />
        )}
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
