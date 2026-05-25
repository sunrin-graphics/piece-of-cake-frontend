import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import {
  CircleAlert,
  ExternalLink,
  Loader2,
  Mail,
  RefreshCw,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { resolveAssetUrl } from '@/api/client';
import { type GraduateListItem, useGraduates } from '@/api/graduates';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';

function GraduateCard({ graduate }: {
  graduate: GraduateListItem;
}) {
  const [photoLoaded, setPhotoLoaded] = useState(true);

  return (
    <div className={s.card}>
      {photoLoaded && graduate.photoUrl
        ? (
          <img
            alt={graduate.name}
            className={s.photo}
            src={resolveAssetUrl(graduate.photoUrl)}
            onError={() => setPhotoLoaded(false)}
          />
        )
        : (
          <div className={s.photoPlaceholder}>
            <User
              aria-hidden
              color={colorVars.grayscale[65]}
              size={32}
            />
          </div>
        )}

      <div className={s.info}>
        <div className={s.nameBlock}>
          <Typography
            variant='title.bigger'
            color={colorVars.grayscale[6]}
          >
            {graduate.name}
          </Typography>

          <Typography
            variant='title.primary'
            color={colorVars.grayscale[6]}
          >
            HONG GILDONG
          </Typography>
        </div>

        <div className={s.infoRow}>
          <Typography
            variant='body.default'
            color={colorVars.grayscale[38]}
            className={s.infoLabel}
          >
            대표 작품
          </Typography>

          {graduate.featuredWork != null
            ? (
              <a
                className={s.infoValueLink}
                href={`/works/${graduate.featuredWork.id}`}
              >
                <ExternalLink
                  aria-hidden
                  color={colorVars.brand.cherishCherry}
                  size={16}
                />

                <Typography
                  variant='body.default'
                  color={colorVars.brand.cherishCherry}
                >
                  {graduate.featuredWork.title}
                </Typography>
              </a>
            )
            : (
              <Typography
                variant='body.default'
                color={colorVars.grayscale[65]}
                className={s.infoValue}
              >
                -
              </Typography>
            )}
        </div>

        {graduate.instagram && (
          <div className={s.infoRow}>
            <Typography
              variant='body.default'
              color={colorVars.grayscale[38]}
              className={s.infoLabel}
            >
              인스타그램
            </Typography>

            <a
              className={s.infoValueLink}
              href={`https://instagram.com/${graduate.instagram.replace('@', '')}`}
              rel='noreferrer'
              target='_blank'
            >
              <ExternalLink
                aria-hidden
                color={colorVars.brand.cherishCherry}
                size={16}
              />

              <Typography
                variant='body.default'
                color={colorVars.brand.cherishCherry}
              >
                {graduate.instagram.startsWith('@')
                  ? graduate.instagram
                  : `@${graduate.instagram}`}
              </Typography>
            </a>
          </div>
        )}

        {graduate.email && (
          <div className={s.infoRow}>
            <Typography
              variant='body.default'
              color={colorVars.grayscale[38]}
              className={s.infoLabel}
            >
              이메일
            </Typography>

            <a
              className={s.infoValueLink}
              href={`mailto:${graduate.email}`}
            >
              <Mail
                aria-hidden
                color={colorVars.brand.cherishCherry}
                size={16}
              />

              <Typography
                variant='body.default'
                color={colorVars.brand.cherishCherry}
              >
                {graduate.email}
              </Typography>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function GraduatesPage() {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useGraduates();

  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <CakeBackground />
      <Header />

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
              참가 인원 목록을 불러오지 못했습니다.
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

        {data != null && (
          <div className={s.grid}>
            {data.map(graduate => (
              <GraduateCard
                key={graduate.id}
                graduate={graduate}
              />
            ))}
          </div>
        )}

        <Footer />
      </VStack>
    </VStack>
  );
}
