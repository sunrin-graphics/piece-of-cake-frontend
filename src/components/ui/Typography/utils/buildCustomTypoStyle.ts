import type { Breakpoint } from '@/components/layout/Stack/types';
import { resolveResponsive } from '@/components/layout/Stack/utils/resolveResponsive';
import type { CustomTypoStyleProps } from '../customTypo.types';
import { resolveCustomTypographyStyle } from './resolveCustomTypographyStyle';

export function buildCustomTypoStyle(props: CustomTypoStyleProps, breakpoint: Breakpoint) {
  return resolveCustomTypographyStyle({
    font: resolveResponsive(props.font, breakpoint),
    weight: resolveResponsive(props.weight, breakpoint),
    size: resolveResponsive(props.size, breakpoint),
    lineHeight: resolveResponsive(props.lineHeight, breakpoint),
    letterSpacing: resolveResponsive(props.letterSpacing, breakpoint),
  });
}
