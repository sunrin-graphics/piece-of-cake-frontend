import { globalStyle, type GlobalStyleRule } from '@vanilla-extract/css';
import { resetLayer } from './layers.css.ts';

function resetStyle(selector: string, rules: GlobalStyleRule) {
  globalStyle(selector, { '@layer': { [resetLayer]: rules } });
}

resetStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: 0,
  padding: 0,
});

resetStyle('html', {
  WebkitTextSizeAdjust: '100%',
  textSizeAdjust: '100%',
});

resetStyle('body', {
  minHeight: '100dvh',
  lineHeight: 1.5,
});

resetStyle('img, picture, video, canvas, svg', {
  display: 'block',
  maxWidth: '100%',
});

resetStyle('input, button, textarea, select', {
  font: 'inherit',
  color: 'inherit',
});

resetStyle('button', {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
});

resetStyle('a', {
  color: 'inherit',
  textDecoration: 'none',
});

resetStyle('ul, ol', { listStyle: 'none' });

resetStyle('p, h1, h2, h3, h4, h5, h6', { overflowWrap: 'break-word' });

resetStyle('#root', {
  isolation: 'isolate',
  position: 'relative',
  zIndex: 1,
});
