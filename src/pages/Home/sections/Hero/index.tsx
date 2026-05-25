import * as s from './hero.css';
import { colorVars } from '@/styles/theme/colors.css';

import PieceOfCakeMain from '@/assets/images/piece-of-cake-main.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { CustomTypo } from '@/components/ui/Typography';

export function HomeHero() {
  return (
    <HStack
      fullWidth
      padding={16}
    >
      <div className={s.hero}>
        <div
          aria-hidden
          className={s.heroOverlay}
        />

        <VStack
          fullWidth
          fullHeight
          spacing={16}
          padding={[24, 16]}
          align='center'
          justify='center'
          className={s.heroContent}
        >
          <CustomTypo
            font='sans'
            weight={600}
            lineHeight='140%'
            letterSpacing='-0.05em'
            color={colorVars.grayscale[100]}
            blendMode='difference'
            size={{
              mobile: 16,
              tablet: 24,
              desktop: 24,
            }}
          >
            선린인터넷고등학교 제14회 콘텐츠디자인과 졸업전시회
          </CustomTypo>

          <PieceOfCakeMain />
        </VStack>
      </div>
    </HStack>
  );
}
