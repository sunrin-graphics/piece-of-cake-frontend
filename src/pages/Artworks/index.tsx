import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { useWorks } from '@/api/works';
import { CakeBackground } from '@/components/CakeBackground';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Typography } from '@/components/ui/Typography';
import { ArtworkList } from '@/pages/Artworks/components/ArtworkList';
import { mapWorksToListItems } from '@/pages/Artworks/data';

export function ArtworksPage() {
  const {
    data,
    isPending,
    isError,
  } = useWorks();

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

        <VStack
          fullWidth
          padding={[24, 32]}
        >
          {isPending && (
            <Typography
              variant='body.default'
              color={colorVars.grayscale[100]}
              textAlign='center'
            >
              작품 목록을 불러오는 중입니다.
            </Typography>
          )}

          {isError && (
            <Typography
              variant='body.default'
              color={colorVars.brand.cherishCherry}
              textAlign='center'
            >
              작품 목록을 불러오지 못했습니다.
            </Typography>
          )}

          {data != null &&
            <ArtworkList items={mapWorksToListItems(data)} />}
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
