import { globalStyle, type GlobalStyleRule } from '@vanilla-extract/css';
import { fontFamily } from './fonts.css.ts';
import { baseLayer } from './layers.css.ts';
import { colorVars } from './theme/colors.css.ts';

function baseStyle(selector: string, rules: GlobalStyleRule) {
  globalStyle(selector, { '@layer': { [baseLayer]: rules } });
}

baseStyle('body', {
  fontFamily: fontFamily.sans,
  fontWeight: 500,
  fontSize: '15px',
  lineHeight: '150%',
  letterSpacing: '-0.05em',
  backgroundImage: `url(/background.png)`,
  backgroundRepeat: 'repeat',
  color: colorVars.brand.brownie,
});
