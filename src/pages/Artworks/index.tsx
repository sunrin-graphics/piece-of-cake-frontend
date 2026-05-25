import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Typography } from '@/components/ui/Typography';
import { ArtworksBackground } from '@/pages/Artworks/background';

export function ArtworksPage() {
  return (
    <VStack
      fullWidth
      background='#2F1611'
      className={s.page}
    >
      <ArtworksBackground />

      <VStack
        fullWidth
        className={s.content}
      >
        <Header />

        <VStack
          fullWidth
          spacing={16}
        >
          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>

          <HStack padding={16}>
            <Typography
              color={colorVars.grayscale[100]}
              variant='title.bigger'
            >선린인터넷고등학교 콘텐츠디자인과
            </Typography>
          </HStack>
        </VStack>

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
