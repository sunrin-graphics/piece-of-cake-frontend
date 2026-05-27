import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import {
  CircleAlert,
  Loader2,
  RefreshCw,
  SquareArrowOutUpRight,
  User,
} from 'lucide-react';
import { memo, type ReactNode, useState } from 'react';
import { resolveAssetUrl } from '@/api/client';
import { type GraduateListItem, useGraduates } from '@/api/graduates';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';

/* ── 서브 컴포넌트 ─────────────────────────────── */

function GraduatePhoto({ name, photoUrl }: {
  name: string; photoUrl: string | null;
}) {
  const [failed, setFailed] = useState(false);

  if (photoUrl == null || failed) {
    return (
      <div className={s.photoCell}>
        <User
          aria-hidden
          color={colorVars.grayscale[65]}
          size={32}
        />
      </div>
    );
  }

  return (
    <div className={s.photoCell}>
      <img
        alt={name}
        className={s.photo}
        loading='lazy'
        src={photoUrl}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function InfoRow({ label, children }: {
  label: string; children: ReactNode;
}) {
  return (
    <div className={s.infoRow}>
      <div className={s.infoLabel}>
        <Typography
          variant='body.default'
          color={colorVars.grayscale[6]}
        >
          {label}
        </Typography>
      </div>

      <div className={s.infoValueCell}>
        {children}
      </div>
    </div>
  );
}

function InfoLink({
  href,
  icon,
  children,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  children: string;
  external?: boolean;
}) {
  return (
    <a
      className={s.infoValueLink}
      href={href}
      rel={external ? 'noreferrer' : undefined}
      target={external ? '_blank' : undefined}
    >
      <span className={s.infoValueLinkInner}>
        {icon}
        <span className={s.infoValueLinkText}>{children}</span>
      </span>
    </a>
  );
}

const GraduateCard = memo(function GraduateCard({ graduate }: {
  graduate: GraduateListItem;
}) {
  const photoUrl = graduate.photoUrl ? resolveAssetUrl(graduate.photoUrl) : null;

  return (
    <div
      className={s.card}
      style={{ display: 'flex' }}
    >
      <GraduatePhoto
        name={graduate.name}
        photoUrl={photoUrl}
      />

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
            {graduate.englishName}
          </Typography>
        </div>

        <InfoRow label='대표 작품'>
          {graduate.featuredWork != null
            ? (
              <InfoLink
                href={`/works/${graduate.featuredWork.id}`}
                icon={(
                  <SquareArrowOutUpRight
                    aria-hidden
                    color='currentColor'
                    size={16}
                  />
                )}
              >
                {graduate.featuredWork.title}
              </InfoLink>
            )
            : (
              <span className={s.infoValueText}>
                <Typography
                  variant='body.default'
                  color={colorVars.grayscale[65]}
                >
                  -
                </Typography>
              </span>
            )}
        </InfoRow>

        <InfoRow label='인스타그램'>
          {graduate.instagram
            ? (
              <InfoLink
                external
                href={`https://instagram.com/${graduate.instagram.replace('@', '')}`}
                icon={(
                  <SquareArrowOutUpRight
                    aria-hidden
                    color='currentColor'
                    size={16}
                  />
                )}
              >
                {graduate.instagram.startsWith('@') ? graduate.instagram : `@${graduate.instagram}`}
              </InfoLink>
            )
            : (
              <span className={s.infoValueText}>
                <Typography
                  variant='body.default'
                  color={colorVars.grayscale[65]}
                >
                  -
                </Typography>
              </span>
            )}
        </InfoRow>

        <InfoRow label='이메일'>
          {graduate.email
            ? (
              <InfoLink
                href={`mailto:${graduate.email}`}
                icon={(
                  <SquareArrowOutUpRight
                    aria-hidden
                    color='currentColor'
                    size={16}
                  />
                )}
              >
                {graduate.email}
              </InfoLink>
            )
            : (
              <span className={s.infoValueText}>
                <Typography
                  variant='body.default'
                  color={colorVars.grayscale[65]}
                >
                  -
                </Typography>
              </span>
            )}
        </InfoRow>
      </div>
    </div>
  );
});

/* ── 페이지 ─────────────────────────────────────── */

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
        padding={24}
        className={s.content}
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
