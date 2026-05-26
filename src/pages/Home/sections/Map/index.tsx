import { colorVars } from '@/styles/theme/colors.css';

import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_VENUE } from '@/constants/exhibition';
import { ExhibitionMap } from '@/pages/Home/sections/Map/ExhibitionMap';

export function HomeMap() {
  return (
    <VStack
      fullWidth
      padding={[48, 16]}
      spacing={16}
      align='center'
    >
      <VStack
        spacing={4}
        align='center'
      >
        <Typography
          variant='body.default'
          color={colorVars.static.white}
        >전시 정보
        </Typography>

        <Typography
          variant='title.bigger'
          whiteSpace='pre-line'
          color={colorVars.static.white}
          textAlign='center'
        >
          선린인터넷고등학교 콘텐츠디자인과{'\n'}제14회 졸업전시회
        </Typography>
      </VStack>

      <VStack
        fullWidth
        spacing={16}
        align='center'
      >
        <VStack
          spacing={8}
          align='center'
        >
          <Typography
            variant='body.accent'
            color={colorVars.grayscale[100]}
            textAlign='center'
          >
            {EXHIBITION_VENUE.address}
          </Typography>
        </VStack>

        <ExhibitionMap />

        <VStack
          spacing={4}
          align='center'
        >
          <Typography
            variant='body.accent'
            color={colorVars.grayscale[100]}
          >
            2026.5.27 ~ 2026.6.12
          </Typography>

          <Typography
            variant='body.accent'
            color={colorVars.grayscale[100]}
            textAlign='center'
          >
            평일 9:00 - 18:00, 일요일 13:00 - 16:00 (토요일 미운영)
          </Typography>
        </VStack>
      </VStack>
    </VStack>
  );
}
