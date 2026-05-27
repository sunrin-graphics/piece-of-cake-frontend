import { colorVars } from '@/styles/theme/colors.css';

import { FileText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Skeleton } from '@/components/ui/Skeleton';
import { Typography } from '@/components/ui/Typography';

type State = 'loading' | 'rendered' | 'error';

type PdfThumbnailProps = {
  url: string;
  width?: number;
  height?: number;
  label?: string;
};

export function PdfThumbnail({ url, width = 320, height = 200, label }: PdfThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<State>('loading');

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const pdfjsLib = await import('pdfjs-dist');
        const workerUrl = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href;
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

        const doc = await pdfjsLib.getDocument({ url, withCredentials: false }).promise;
        const page = await doc.getPage(1);

        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const viewport = page.getViewport({ scale: 1 });
        const scale = Math.max(width / viewport.width, height / viewport.height);
        const scaled = page.getViewport({ scale });

        canvas.width = scaled.width;
        canvas.height = scaled.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        await page.render({ canvasContext: ctx, canvas, viewport: scaled }).promise;

        if (!cancelled) setState('rendered');
      } catch {
        if (!cancelled) setState('error');
      }
    }

    setState('loading');
    void render();

    return () => { cancelled = true; };
  }, [url, width, height]);

  if (state === 'error') {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        width,
        height,
        backgroundColor: colorVars.grayscale[90],
        outline: `1.5px solid ${colorVars.grayscale[6]}`,
        outlineOffset: '-1.5px',
      }}>
        <FileText aria-hidden color={colorVars.grayscale[50]} size={32} />
        <Typography variant='body.default' color={colorVars.grayscale[38]}>
          PDF를 불러올 수 없습니다.
        </Typography>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', outline: `1.5px solid ${colorVars.grayscale[6]}`, outlineOffset: '-1.5px' }}>
      {state === 'loading' && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <Skeleton width={width} height={height} />
        </div>
      )}
      <canvas
        ref={canvasRef}
        aria-label={label}
        style={{
          display: 'block',
          width,
          height,
          objectFit: 'cover',
          opacity: state === 'rendered' ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      />
    </div>
  );
}
