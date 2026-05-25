import * as s from './page.css';

import { CakeBackground } from '@/components/CakeBackground';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import {
  HomeExhibitionDescription,
  HomeHero,
  HomeThanks,
  HomeYoutube,
} from '@/pages/Home/sections';

export function HomePage() {
  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <CakeBackground />

      <VStack
        fullWidth
        className={s.content}
      >
        <Header />
        <HomeHero />
        <HomeExhibitionDescription />
        <HomeYoutube />
        <HomeThanks />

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
