import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { CircleAlert, Loader2, RefreshCw } from 'lucide-react';
import { useWorks } from '@/api/works';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { HeaderSpacer } from '@/components/sections/Header';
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
      <HeaderSpacer />

      <VStack
        fullWidth
        spacing={16}
        className={s.content}
        padding={24}
      >

        {isPending && (

          <VStack

            fullWidth

            align='center'

            justify='center'

            spacing={8}

            className={s.statusState}

          >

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

          </VStack>

        )}

        {isError && (

          <VStack

            fullWidth

            align='center'

            justify='center'

            spacing={8}

            className={s.statusState}

          >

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

          </VStack>

        )}

        {data != null &&

          <ArtworkList items={mapWorksToListItems(data)} />}

        <Footer />
      </VStack>

    </VStack>

  );
}

