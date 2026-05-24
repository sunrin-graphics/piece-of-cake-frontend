import { globalStyle, type GlobalStyleRule } from '@vanilla-extract/css';
import { fontFamily } from './fonts.css.ts';
import { baseLayer } from './layers.css.ts';

function baseStyle(selector: string, rules: GlobalStyleRule) {
  globalStyle(selector, { '@layer': { [baseLayer]: rules } });
}

baseStyle('body', {
  fontFamily: fontFamily.sans,
  fontWeight: 400,
});

baseStyle('h1, h2, h3, h4, h5, h6', { fontFamily: fontFamily.display });
