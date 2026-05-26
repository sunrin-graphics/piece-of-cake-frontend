import { colorVars } from '@/styles/theme/colors.css';

import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

export function HomeMap() {
  return (
    <VStack
      padding={[48, 16]}
      spacing={16}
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
        >
          선린인터넷고등학교 콘텐츠디자인과{'\n'}제14회 졸업전시회
        </Typography>
      </VStack>

      <VStack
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
          >
            서울특별시 용산구 원효로97길 33-4, 2호관 2층 상설전시장
          </Typography>
        </VStack>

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
          >
            평일 9:00 - 18:00, 일요일 13:00 - 16:00 (토요일 미운영)
          </Typography>
        </VStack>
      </VStack>
    </VStack>
  );
}
