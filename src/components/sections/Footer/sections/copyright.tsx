import { colorVars } from '@/styles/theme/colors.css';

import SunrinLogo from '@/assets/icons/sunrin.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

export function FooterCopyright() {
  return (
    <VStack
      fullWidth
      padding={16}
      spacing={4}
    >
      <HStack
        spacing={4}
        align='center'
      >
        <SunrinLogo />

        <Typography
          variant='body.accent'
          color={colorVars.grayscale[6]}
        >선린인터넷고등학교 콘텐츠디자인과
        </Typography>
      </HStack>

      <Typography
        variant='body.default'
        color={colorVars.grayscale[38]}
        whiteSpace='pre-line'
      >© 2026 선린인터넷고등학교 콘텐츠디자인과{'\n'}서울특별시 용산구 원효로97길 33-4{'\n'}Tel. 713-6213 | Fax. 704-0960
      </Typography>
    </VStack>
  );
}
