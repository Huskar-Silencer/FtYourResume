# FtYourResume · Resume Editor

A modern, elegant online resume editor with Chinese/English bilingual support, built with **React 19 + TypeScript + Vite + Ant Design 6**.

## ✨ Features

- **8 elegant templates**: Classic, Modern, Minimalist, Timeline, Elegant, Swiss (Bauhaus), Vivid (color-block), Poster (serif × sans)
- **Three-panel real-time editing**: sections/settings panel · form editor · live A4 preview
- **Drag to reorder**: drag-sort sections and list items (`@dnd-kit`)
- **Click-to-jump preview**: click a section in the preview to jump to its editor
- **Page count indicator**: live "N pages" badge with dashed page-break lines; **Auto one-page** compresses content to a single page (referencing magic-resume's logic)
- **Markdown editing**: all description/details/skills/self-evaluation fields support Markdown with a built-in "Edit/Preview" toggle
- **Undo / Redo**: `Ctrl+Z` / `Ctrl+Shift+Z`, per-resume history
- **Drafts management**: multiple resume drafts with create / copy / delete / switch
- **Import / Export**: export PDF (isolated print iframe), JSON, Markdown; import JSON
- **Custom basic fields**: 12 toggleable fields + arbitrary custom fields
- **Custom sections**: freely add modules and items
- **Theme & fonts**: theme color, 17 fonts (including bundled Alibaba PuHuiTi / MiSans / Noto Sans SC / Source Han Serif SC)
- **Dark mode**: one-click switch via antd `darkAlgorithm` + CSS variables
- **Bilingual**: entire UI, sample content, and exports switch with language
- **Auto save**: data persisted to localStorage

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview the build
npm run preview

# Lint
npm run lint
```

Open `http://localhost:5173` (default port).

## 🗂️ Project Structure

```
src/
├── App.tsx                    # App entry: landing/editor switch, antd theme & locale
├── components/
│   ├── Landing.tsx            # Landing page
│   ├── ResumeEditor.tsx       # Three-panel editor
│   ├── editor/
│   │   ├── SectionMenu.tsx    # Section list (drag/visibility/custom)
│   │   ├── SettingsPanel.tsx  # Global settings (template/theme/font/spacing/auto one page)
│   │   ├── EditPanel.tsx      # Dispatches editor by active section
│   │   ├── DraftsModal.tsx    # Draft management + JSON import
│   │   ├── dateInputs.tsx     # Unified date pickers (month / month range)
│   │   ├── MarkdownEditor.tsx # Markdown edit/preview
│   │   ├── Sortable.tsx       # Drag-sort wrapper
│   │   └── sections/          # Section editors
│   └── Preview/
│       ├── ResumePreview.tsx  # A4 preview, scaling, pagination, auto one page
│       └── templates/         # 8 templates + shared renderers + registry
├── store/                     # Zustand stores (resume, language, theme)
├── i18n/                      # zh/en translation dictionary + useI18n
├── types/resume.ts            # Data types
├── config/initialResumeData.ts# zh/en sample & blank resumes
└── utils/                     # markdown generation, JSON import, print export, fonts
```

## 🛠️ Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Ant Design 6** (UI components + dark algorithm + zh/en locale)
- **Zustand** (state management, localStorage persistence)
- **framer-motion** (smooth transitions)
- **@dnd-kit** (drag-and-drop)
- **react-resizable-panels** (resizable/collapsible panels)
- **react-markdown + remark-gfm** (Markdown rendering)
- **dayjs** (date handling)

## 📄 Export Notes

- **PDF**: builds an isolated A4 print document via a hidden iframe (`@page` + `box-decoration-break: clone`), keeping paper size, content position, and page count consistent with the preview; supports `print-color-adjust` for theme backgrounds and bundled fonts
- **JSON**: full resume data, importable back
- **Markdown**: generates a Markdown document with field labels in the current language

## 🧩 Extending

**Add a template**: create a template component in `src/components/Preview/templates/`, then register one line in `registry.tsx` (see `VividTemplate.tsx` / `LuxuryTemplate.tsx`).

**Add translations**: add keys to the matching section in both the zh and en dictionaries in `src/i18n/index.ts`.

## 📝 License

For personal learning and use only.
