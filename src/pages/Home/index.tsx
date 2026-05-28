import * as s from './page.css';

import { CakeBackground } from '@/components/CakeBackground';
import { useHomeCakeBackgroundBounds } from '@/components/CakeBackground/useHomeCakeBackgroundBounds';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { HeaderSpacer } from '@/components/sections/Header';
import {
  HomeExhibitionDescription,
  HomeHero,
  HomeMap,
  HomeThanks,
  HomeYoutube,
} from '@/pages/Home/sections';

export function HomePage() {
  const {
    topOffset,
    targetRef: heroBoxRef,
    overlayRect,
  } = useHomeCakeBackgroundBounds();

  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <CakeBackground
        topOffset={topOffset}
        overlayRect={overlayRect}
      />

      <VStack
        fullWidth
        className={s.content}
        align='center'
      >
        <HeaderSpacer />
        <HomeHero boxRef={heroBoxRef} />
        <HomeExhibitionDescription />
        <HomeMap />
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
