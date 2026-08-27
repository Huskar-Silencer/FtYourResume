import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './markdown.css';

export function MarkdownContent({ children }: { children: string }) {
  return (
    <div className="markdown-content">
      <Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>
    </div>
  );
}
