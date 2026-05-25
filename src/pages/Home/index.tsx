import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import PieceOfCakeMain from '@/assets/images/piece-of-cake-main.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { CustomTypo, Typography } from '@/components/ui/Typography';
import { CakeBackground, HeroBackground } from '@/components/CakeBackground';

const descriptions = [
  `완성된 결과물을 보며 사람들은 쉽게 말합니다.
  시선을 사로잡는 화려한 색감, 완벽한 레이아웃
  사람들의 눈에 닿는 결과물은 너무나 당연하게도 아름답습니다.`,
];

export function HomePage() {
  return (
    <VStack
      fullWidth
      className={s.page}
    >
      {/* 페이지 전체 뒤 — 갈색 박스 레이어 아래에서 시작 */}
      <CakeBackground offsetTop={80} />

      <VStack
        fullWidth
        className={s.content}
      >
        <Header />

        <HStack
          fullWidth
          padding={16}
          background={{ brand: 'brownie' }}
          className={s.heroShell}
        >
          <HeroBackground
            rounded={24}
            overlay='#00000033'
            minHeight={640}
          >
            <VStack
              fullWidth
              fullHeight
              spacing={16}
              padding={[24, 16]}
              align='center'
              justify='center'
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
          </HeroBackground>
        </HStack>

        <VStack
          fullWidth
          spacing={16}
          justify='center'
          align='center'
          padding={[32, 16]}
        >
          <Typography
            variant='body.accent'
            color={colorVars.brand.cherishCherry}
          >
            전시 설명
          </Typography>

          <VStack
            fullWidth
            align='center'
            spacing={16}
          >
            {
              descriptions.map((description, index) => (
                <Typography
                  key={index}
                  color={colorVars.grayscale[100]}
                  variant={{
                    mobile: 'body.bigger1', tablet: 'body.bigger2', desktop: 'body.paragraph',
                  }}
                >
                  {description}
                </Typography>
              ))
            }
          </VStack>
        </VStack>

        <HStack
          fullWidth
          background={colorVars.static.white}
        >
          <Footer />
        </HStack>
      </VStack>
    </VStack>
  );
}
