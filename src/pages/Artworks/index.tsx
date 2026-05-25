import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { CircleAlert, Loader2, RefreshCw } from 'lucide-react';
import { useWorks } from '@/api/works';
import { CakeBackground } from '@/components/CakeBackground';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { ArtworkList } from '@/pages/Artworks/components/ArtworkList';
import { mapWorksToListItems } from '@/pages/Artworks/data';

export function ArtworksPage() {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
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
            <div className={s.statusState}>
              <Loader2
                aria-hidden
                className={s.spinner}
                color={colorVars.grayscale[100]}
                size={24}
              />

              <Typography
                variant='body.default'
                color={colorVars.grayscale[100]}
                textAlign='center'
              >
                불러오는 중...
              </Typography>
            </div>
          )}

          {isError && (
            <div className={s.statusState}>
              <CircleAlert
                aria-hidden
                color={colorVars.brand.cherishCherry}
                size={24}
              />

              <Typography
                variant='body.default'
                color={colorVars.brand.cherishCherry}
                textAlign='center'
              >
                작품 목록을 불러오지 못했습니다.
              </Typography>

              <Button
                type='button'
                disabled={isFetching}
                leading={(
                  <RefreshCw
                    aria-hidden
                    className={isFetching ? s.spinner : undefined}
                    color={colorVars.brand.chocolate}
                    size={16}
                  />
                )}
                onClick={() => {
                  void refetch();
                }}
              >
                다시 불러오기
              </Button>
            </div>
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
