import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import PieceOfCakeMain from '@/assets/images/piece-of-cake-main.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { CustomTypo } from '@/components/ui/Typography';
import { ArtworksBackground } from '@/pages/Artworks/background';
import { CakeBackgroundWindow } from '@/pages/Artworks/CakeBackgroundWindow';

export function HomePage() {
  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <ArtworksBackground />

      <VStack
        fullWidth
        className={s.content}
      >
        <Header />

        <HStack
          fullWidth
          padding={16}
        >
          <CakeBackgroundWindow rounded={24}>
            <VStack
              fullWidth
              spacing={16}
              padding={[24, 0]}
              align='center'
              background={['#00000033', colorVars.brand.brownie]}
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
          </CakeBackgroundWindow>
        </HStack>

        <HStack
          fullWidth
          padding={8}
        >
          <Footer />
        </HStack>
      </VStack>
    </VStack>
  );
}
