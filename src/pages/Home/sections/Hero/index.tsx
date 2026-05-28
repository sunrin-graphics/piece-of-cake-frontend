import * as s from './hero.css';
import { colorVars } from '@/styles/theme/colors.css';

import { ClapperboardIcon } from 'lucide-react';
import PieceOfCakeMain from '@/assets/images/piece-of-cake-main.svg?react';
import { Countdown } from '@/components/Countdown';
import { HStack, VStack } from '@/components/layout/Stack';
import { Button } from '@/components/ui/Button';
import { CustomTypo } from '@/components/ui/Typography';
import { useExhibition } from '@/contexts/ExhibitionContext';
import InstagramIcon from './assets/instagram.svg?react';

const BASE_URL = import.meta.env.BASE_URL;

export function HomeHero({ boxRef }: {
  boxRef?: (element: HTMLDivElement | null) => void;
}) {
  const { isOpen } = useExhibition();

  return (
    <div
      ref={boxRef}
      className={s.heroWrapper}
    >
      <div className={s.hero}>
        <svg
          width='0'
          height='0'
          style={{ position: 'absolute' }}
        >
          <defs>
            <pattern
              id='photo-fill'
              patternUnits='objectBoundingBox'
              width='1'
              height='1'
            >
              <image
                href={`${BASE_URL}joljunwui.png`}
                x='-100'
                y='60'
                width='620'
                height='800'
                preserveAspectRatio='xMidYMid slice'
              />
            </pattern>
          </defs>
        </svg>

        <VStack
          fullWidth
          fullHeight
          spacing={16}
          padding={[36, 0]}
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

          {!isOpen && <Countdown />}

          <div className={s.logoWrapper}>
            <PieceOfCakeMain
              aria-label='PIECE OF CAKE!'
              className={s.mainLogo}
              role='img'
            />

            <PieceOfCakeMain
              aria-hidden
              className={`${s.mainLogo} ${s.photoOverlay}`}
            />
          </div>

          <HStack spacing={10}>
            <Button
              href='https://www.youtube.com/watch?v=FDYafDxJTjQ'
              leading={(
                <ClapperboardIcon
                  size={20}
                  color={colorVars.brand.chocolate}
                />
              )}
            >공식 티저 보러가기
            </Button>

            <Button
              leading={<InstagramIcon color={colorVars.brand.chocolate} />}
              href='https://www.instagram.com/sunrin.design_exhibit/'
            >인스타그램
            </Button>
          </HStack>
        </VStack>
      </div>
    </div>
  );
}
