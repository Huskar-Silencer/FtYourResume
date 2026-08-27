import { useEffect, useState } from 'react';
import { App, Badge, Button, Dropdown, Input, Popconfirm, Space, Tabs, Tooltip, Typography } from 'antd';
import {
  ClearOutlined,
  CopyOutlined,
  DownloadOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  GlobalOutlined,
  HomeOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  PlusOutlined,
  RedoOutlined,
  SettingOutlined,
  SunOutlined,
  UndoOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Group, Panel, Separator, usePanelRef } from 'react-resizable-panels';
import { useActiveResume, useResumeStore } from '../store/useResumeStore';
import { useThemeStore } from '../store/useThemeStore';
import { useLanguageStore } from '../store/useLanguageStore';
import type { Lang } from '../store/useLanguageStore';
import { useI18n } from '../i18n';
import { FONT_FAMILY_MAP, getDefaultSectionIcon } from '../types/resume';
import type { TemplateId } from '../types/resume';
import { exportResumeAsJson, exportResumeAsMarkdown } from '../utils/export';
import { exportResumeToBrowserPrint } from '../utils/print';
import { SectionMenu } from './editor/SectionMenu';
import { SettingsPanel } from './editor/SettingsPanel';
import { EditPanel } from './editor/EditPanel';
import { DraftsModal } from './editor/DraftsModal';
import { CreateResumeModal } from './editor/CreateResumeModal';
import { ResumePreview } from './Preview/ResumePreview';

function Header({
  onOpenDrafts,
  onCreate,
  onToggleSidebar,
  onBackHome,
  sidebarCollapsed,
}: {
  onOpenDrafts: () => void;
  onCreate: () => void;
  onToggleSidebar: () => void;
  onBackHome: () => void;
  sidebarCollapsed: boolean;
}) {
  const resume = useActiveResume();
  const updateTitle = useResumeStore((s) => s.updateTitle);
  const resetSample = useResumeStore((s) => s.resetSample);
  const clearAll = useResumeStore((s) => s.clearAll);
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const resumeCount = useResumeStore((s) => Object.keys(s.resumes).length);
  const canUndo = useResumeStore((s) => (s.history[s.activeResumeId]?.length ?? 0) > 0);
  const canRedo = useResumeStore((s) => (s.future[s.activeResumeId]?.length ?? 0) > 0);
  const mode = useThemeStore((s) => s.mode);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const lang = useLanguageStore((s) => s.lang);
  const toggleLang = useLanguageStore((s) => s.toggle);
  const { t } = useI18n();
  const { message } = App.useApp();

  useEffect(() => {
    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT');

    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || isEditable(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo]);

  const handleExport = ({ key }: { key: string }) => {
    if (key === 'json') exportResumeAsJson(resume);
    else if (key === 'md') exportResumeAsMarkdown(resume, lang);
    else if (key === 'pdf') {
      const content = document.getElementById('resume-print-content');
      if (content) {
        void exportResumeToBrowserPrint({
          content,
          pagePadding: resume.globalSettings.pagePadding,
          fontFamily: FONT_FAMILY_MAP[resume.globalSettings.fontFamily] ?? FONT_FAMILY_MAP.default,
          title: resume.title,
        });
      }
    }
  };

  return (
    <div
      style={{
        height: 56,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 16px',
        borderBottom: '1px solid var(--border-color)',
        background: 'var(--panel-bg)',
        flexShrink: 0,
      }}
    >
      <Tooltip title={t('landing.backHome')}>
        <Button type="text" icon={<HomeOutlined />} onClick={onBackHome} />
      </Tooltip>
      <Tooltip title={sidebarCollapsed ? t('header.expandToolbar') : t('header.collapseToolbar')}>
        <Button
          type="text"
          icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleSidebar}
        />
      </Tooltip>
      <FileTextOutlined style={{ fontSize: 22, color: '#1677ff' }} />
      <Typography.Text strong style={{ whiteSpace: 'nowrap' }}>
        {t('header.title')}
      </Typography.Text>
      <Input
        value={resume.title}
        onChange={(e) => updateTitle(e.target.value)}
        placeholder={t('header.resumeTitle')}
        variant="borderless"
        style={{ maxWidth: 280, fontWeight: 500 }}
      />
      <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
        {t('drafts.newResume')}
      </Button>
      <Button icon={<FolderOpenOutlined />} onClick={onOpenDrafts}>
        {t('header.drafts')}
        <Badge count={resumeCount} size="small" style={{ marginLeft: 6 }} color="#1677ff" />
      </Button>
      <div style={{ flex: 1 }} />
      <Space>
        <Tooltip title={t('header.undo')}>
          <Button icon={<UndoOutlined />} disabled={!canUndo} onClick={undo} />
        </Tooltip>
        <Tooltip title={t('header.redo')}>
          <Button icon={<RedoOutlined />} disabled={!canRedo} onClick={redo} />
        </Tooltip>
        <Tooltip title={t('header.copyResume')}>
          <Button
            icon={<CopyOutlined />}
            onClick={() => {
              duplicateResume(resume.id);
              message.success(t('header.copied'));
            }}
          />
        </Tooltip>
        <Popconfirm
          title={t('header.restoreConfirm')}
          onConfirm={resetSample}
          okText={t('header.ok')}
          cancelText={t('header.cancel')}
        >
          <Button icon={<ClearOutlined />}>{t('header.restore')}</Button>
        </Popconfirm>
        <Popconfirm
          title={t('header.clearConfirm')}
          onConfirm={clearAll}
          okText={t('header.ok')}
          cancelText={t('header.cancel')}
        >
          <Button danger>{t('header.clear')}</Button>
        </Popconfirm>
        <Dropdown
          menu={{
            items: [
              { key: 'pdf', label: t('header.exportPdf') },
              { key: 'json', label: t('header.exportJson') },
              { key: 'md', label: t('header.exportMarkdown') },
            ],
            onClick: handleExport,
          }}
        >
          <Button type="primary" icon={<DownloadOutlined />}>
            {t('header.export')}
          </Button>
        </Dropdown>
        <Tooltip title={lang === 'zh' ? 'English' : '中文'}>
          <Button icon={<GlobalOutlined />} onClick={toggleLang}>
            {lang === 'zh' ? 'EN' : '中'}
          </Button>
        </Tooltip>
        <Tooltip title={mode === 'light' ? t('header.darkMode') : t('header.lightMode')}>
          <Button
            icon={mode === 'light' ? <MoonOutlined /> : <SunOutlined />}
            onClick={toggleTheme}
          />
        </Tooltip>
      </Space>
    </div>
  );
}

function MiddlePanel() {
  const resume = useActiveResume();
  const renameSection = useResumeStore((s) => s.renameSection);
  const { t } = useI18n();
  const section = resume.menuSections.find((s) => s.id === resume.activeSection);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--panel-secondary-bg)' }}>
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--panel-bg)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 20 }}>
          {section?.icon || getDefaultSectionIcon(section?.id ?? 'basic')}
        </span>
        {section && section.id !== 'basic' ? (
          <Input
            value={section.title}
            onChange={(e) => renameSection(section.id, e.target.value)}
            style={{ fontWeight: 600, fontSize: 17, flex: 1 }}
            variant="borderless"
          />
        ) : (
          <Typography.Text strong style={{ fontSize: 17 }}>
            {t('header.basicInfo')}
          </Typography.Text>
        )}
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <EditPanel />
      </div>
    </div>
  );
}

export default function ResumeEditor({ onBackHome }: { onBackHome: () => void }) {
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const leftPanelRef = usePanelRef();
  const editorPanelRef = usePanelRef();
  const createResume = useResumeStore((s) => s.createResume);
  const { t } = useI18n();

  const handleCreate = (templateId: TemplateId, lang: Lang) => {
    createResume(templateId, lang);
    setCreateOpen(false);
  };

  const toggleSidebar = () => {
    const left = leftPanelRef.current;
    const editor = editorPanelRef.current;
    if (!left || !editor) return;
    if (left.isCollapsed()) {
      left.expand();
      editor.expand();
      setSidebarCollapsed(false);
    } else {
      left.collapse();
      editor.collapse();
      setSidebarCollapsed(true);
    }
  };

  const tabs = [
    {
      key: 'sections',
      label: (
        <Tooltip title={t('tabs.sections')}>
          <UnorderedListOutlined />
        </Tooltip>
      ),
      children: <SectionMenu />,
    },
    {
      key: 'settings',
      label: (
        <Tooltip title={t('tabs.settings')}>
          <SettingOutlined />
        </Tooltip>
      ),
      children: <SettingsPanel />,
    },
  ];

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header
        onOpenDrafts={() => setDraftsOpen(true)}
        onCreate={() => setCreateOpen(true)}
        onToggleSidebar={toggleSidebar}
        onBackHome={onBackHome}
        sidebarCollapsed={sidebarCollapsed}
      />
      <Group orientation="horizontal" style={{ flex: 1, minHeight: 0 }}>
        <Panel
          id="sections"
          panelRef={leftPanelRef}
          collapsible
          collapsedSize={0}
          defaultSize={300}
          minSize={220}
          maxSize={480}
          className="panel-sections"
          onResize={(size) => setSidebarCollapsed(size.inPixels < 1)}
        >
          <aside
            style={{
              height: '100%',
              background: 'var(--panel-bg)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Tabs
              centered
              defaultActiveKey="sections"
              items={tabs}
              style={{ flex: 1, overflow: 'auto', padding: '0 12px' }}
            />
          </aside>
        </Panel>

        <Separator className="resize-separator" />

        <Panel
          id="editor"
          panelRef={editorPanelRef}
          collapsible
          collapsedSize={0}
          defaultSize={420}
          minSize={320}
          maxSize={780}
          className="panel-editor"
        >
          <MiddlePanel />
        </Panel>

        <Separator className="resize-separator" />

        <Panel id="preview" minSize={320} className="panel-preview" style={{ overflow: 'hidden' }}>
          <ResumePreview />
        </Panel>
      </Group>

      <DraftsModal
        open={draftsOpen}
        onClose={() => setDraftsOpen(false)}
        onCreate={() => setCreateOpen(true)}
      />
      <CreateResumeModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}
