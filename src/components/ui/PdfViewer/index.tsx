import { colorVars } from '@/styles/theme/colors.css';

import { FileText, Loader2 } from 'lucide-react';
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Typography } from '@/components/ui/Typography';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

type ViewerState = 'loading' | 'ready' | 'error';

type PdfViewerProps = {
  url: string;
};

function PdfPage({ page, containerWidth }: {
  page: PDFPageProxy;
  containerWidth: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || containerWidth <= 0) return;

    const baseViewport = page.getViewport({ scale: 1 });
    const scale = containerWidth / baseViewport.width;
    const viewport = page.getViewport({ scale });

    canvas.width = viewport.width;

    canvas.height = viewport.height;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    setRendered(false);

    const renderTask = page.render({
      canvasContext: ctx, canvas, viewport,
    });

    let cancelled = false;

    renderTask.promise
      .then(() => {
        if (!cancelled) setRendered(true);
      })
      .catch(() => {
      });

    return () => {
      cancelled = true;

      renderTask.cancel();
    };
  }, [page, containerWidth]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        width: '100%',
        opacity: rendered ? 1 : 0,
        transition: 'opacity 0.15s ease',
        backgroundColor: '#fff',
      }}
    />
  );
}

export function PdfViewer({ url }: PdfViewerProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const [state, setState] = useState<ViewerState>('loading');
  const [pages, setPages] = useState<PDFPageProxy[]>([]);
  const observerRef = useRef<ResizeObserver | null>(null);

  const containerRef = useCallback((el: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();

      observerRef.current = null;
    }

    if (!el) return;

    const readWidth = () => {
      const rect = el.getBoundingClientRect();

      if (rect.width > 0) {
        setContainerWidth(Math.floor(rect.width));
      }
    };

    readWidth();

    const observer = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width;

      if (w) setContainerWidth(Math.floor(w));
    });

    observer.observe(el);

    observerRef.current = observer;
  }, []);

  useLayoutEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setState('loading');

      try {
        const doc: PDFDocumentProxy = await pdfjsLib.getDocument({
          url, withCredentials: false,
        }).promise;

        const loaded: PDFPageProxy[] = [];

        for (let i = 1; i <= doc.numPages; i++) {
          loaded.push(await doc.getPage(i));
        }

        if (!cancelled) {
          setPages(loaded);

          setState('ready');
        }
      } catch {
        if (!cancelled) setState('error');
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%', backgroundColor: colorVars.grayscale[90],
      }}
    >
      {state === 'loading' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            minHeight: '40vh',
          }}
        >
          <Loader2
            aria-hidden
            size={24}
            color={colorVars.grayscale[50]}
            style={{ animation: 'spin 1s linear infinite' }}
          />

          <Typography
            variant='body.default'
            color={colorVars.grayscale[50]}
          >
            PDF 불러오는 중...
          </Typography>
        </div>
      )}

      {state === 'error' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            minHeight: '40vh',
          }}
        >
          <FileText
            aria-hidden
            size={32}
            color={colorVars.grayscale[50]}
          />

          <Typography
            variant='body.default'
            color={colorVars.grayscale[38]}
          >
            PDF를 불러올 수 없습니다.
          </Typography>
        </div>
      )}

      {state === 'ready' && containerWidth > 0 && pages.map((page, i) => (
        <div
          key={i}
          style={{ borderBottom: i < pages.length - 1 ? `1px solid ${colorVars.grayscale[90]}` : undefined }}
        >
          <PdfPage
            page={page}
            containerWidth={containerWidth}
          />
        </div>
      ))}
    </div>
  );
}

