import { FONT_FACE_RULES } from './fonts';

interface PrintOptions {
  content: HTMLElement;
  pagePadding: number;
  fontFamily: string;
  title?: string;
}

const waitForReady = async (win: Window) => {
  const doc = win.document;
  try {
    if (doc.fonts?.ready) {
      await doc.fonts.ready;
    }
  } catch {
    // ignore font loading errors
  }

  const images = Array.from(doc.images);
  await Promise.all(
    images
      .filter((img) => !img.complete)
      .map(
        (img) =>
          new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }),
      ),
  );

  await new Promise<void>((resolve) => {
    win.requestAnimationFrame(() => win.requestAnimationFrame(() => resolve()));
  });
};

export const exportResumeToBrowserPrint = async ({ content, pagePadding, fontFamily, title }: PrintOptions) => {
  const printFrame = document.createElement('iframe');
  printFrame.style.position = 'absolute';
  printFrame.style.width = '1px';
  printFrame.style.height = '1px';
  printFrame.style.left = '-9999px';
  printFrame.style.top = '0';
  printFrame.style.visibility = 'hidden';
  document.body.appendChild(printFrame);

  const iframeWindow = printFrame.contentWindow;
  if (!iframeWindow) {
    document.body.removeChild(printFrame);
    return;
  }

  try {
    iframeWindow.document.open();

    const cloned = content.cloneNode(true) as HTMLElement;
    const transformValue = cloned.style.transform || '';
    const scaleMatch = transformValue.match(/scale\(([\d.]+)\)/);
    cloned.style.removeProperty('transform');
    cloned.style.removeProperty('transform-origin');
    cloned.style.removeProperty('width');
    cloned.style.removeProperty('padding');
    if (scaleMatch) {
      const scale = Number(scaleMatch[1]);
      if (Number.isFinite(scale) && scale > 0 && scale < 1) {
        cloned.style.setProperty('zoom', String(scale));
      }
    }

    const allStyles = Array.from(document.styleSheets)
      .map((sheet) => {
        try {
          return Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join('\n');
        } catch {
          return '';
        }
      })
      .join('\n');

    const html = `<!DOCTYPE html>
<html>
<head>
  <title>${title || 'Resume'}</title>
  <style>
    ${FONT_FACE_RULES}

    @page {
      size: A4;
      margin: 0;
    }
    * {
      box-sizing: border-box;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: white !important;
    }
    body {
      font-family: ${fontFamily};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    #print-content {
      width: 210mm;
      margin: 0 auto;
      padding: ${pagePadding}px;
      background: white;
      box-sizing: border-box;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
      font-family: ${fontFamily};
      color: #1f1f1f;
    }
    #print-content * {
      box-shadow: none !important;
    }
    .page-break-line,
    .resume-page-count {
      display: none !important;
    }
    ${allStyles}
  </style>
</head>
<body>
  <div id="print-content">${cloned.outerHTML}</div>
</body>
</html>`;

    iframeWindow.document.write(html);
    iframeWindow.document.close();

    await waitForReady(iframeWindow);

    iframeWindow.focus();
    iframeWindow.print();

    setTimeout(() => {
      if (document.body.contains(printFrame)) {
        document.body.removeChild(printFrame);
      }
    }, 1000);
  } catch (error) {
    console.error('Print export error:', error);
    if (document.body.contains(printFrame)) {
      document.body.removeChild(printFrame);
    }
  }
};
