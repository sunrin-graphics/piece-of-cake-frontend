import * as s from './page.css';

import { CakeBackground } from '@/components/CakeBackground';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { HomeExhibitionDescription, Hero } from '@/pages/Home/sections';
import { colorVars } from '@/styles/theme/colors.css';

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

        <Hero />

        <HomeExhibitionDescription />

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
