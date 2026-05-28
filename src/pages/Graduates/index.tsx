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
import { motion } from 'framer-motion';
import { resolveAssetUrl } from '@/api/client';
import { type GraduateListItem, useGraduates } from '@/api/graduates';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { HeaderSpacer } from '@/components/sections/Header';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { bodyTypography, titleTypography } from '@/styles/theme';

/* ── 카드 영역에서 재사용하는 상수 (렌더마다 객체 생성 방지) ── */

const COLOR_6: React.CSSProperties = { color: colorVars.grayscale[6] };
const COLOR_65: React.CSSProperties = { color: colorVars.grayscale[65] };

const LINK_ICON = (
  <SquareArrowOutUpRight
    aria-hidden
    color='currentColor'
    size={16}
  />
);

const PLACEHOLDER = (
  <span className={s.infoValueText}>
    <span
      className={bodyTypography.default}
      style={COLOR_65}
    >
      -
    </span>
  </span>
);

const USER_ICON = (
  <User
    aria-hidden
    color={colorVars.grayscale[65]}
    size={32}
  />
);

/* ── 서브 컴포넌트 ─────────────────────────────── */

function GraduatePhoto({ name, photoUrl }: {
  name: string; photoUrl: string | null;
}) {
  const [failed, setFailed] = useState(false);

  if (photoUrl == null || failed) {
    return (
      <div className={s.photoCell}>
        {USER_ICON}
      </div>
    );
  }

  return (
    <div className={s.photoCell}>
      <img
        alt={name}
        className={s.photo}
        decoding='async'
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
        <span
          className={bodyTypography.default}
          style={COLOR_6}
        >
          {label}
        </span>
      </div>

      <div className={s.infoValueCell}>
        {children}
      </div>
    </div>
  );
}

function InfoLink({
  href,
  children,
  external = false,
}: {
  href: string;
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
        {LINK_ICON}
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
          <h1
            className={titleTypography.bigger}
            style={COLOR_6}
          >
            {graduate.name}
          </h1>

          <h3
            className={titleTypography.primary}
            style={COLOR_6}
          >
            {graduate.englishName}
          </h3>
        </div>

        <InfoRow label='대표 작품'>
          {graduate.featuredWork != null
            ? (
              <InfoLink href={`/2026/works/${graduate.featuredWork.id}`}>
                {graduate.featuredWork.title}
              </InfoLink>
            )
            : PLACEHOLDER}
        </InfoRow>

        <InfoRow label='인스타그램'>
          {graduate.instagram
            ? (
              <InfoLink
                external
                href={`https://instagram.com/${graduate.instagram.replace('@', '')}`}
              >
                {graduate.instagram.startsWith('@') ? graduate.instagram : `@${graduate.instagram}`}
              </InfoLink>
            )
            : PLACEHOLDER}
        </InfoRow>

        <InfoRow label='이메일'>
          {graduate.email
            ? (
              <InfoLink href={`mailto:${graduate.email}`}>
                {graduate.email}
              </InfoLink>
            )
            : PLACEHOLDER}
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
      <HeaderSpacer />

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
            {data.map((graduate, index) => (
              <motion.div
                key={graduate.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: index * 0.06,
                }}
              >
                <GraduateCard graduate={graduate} />
              </motion.div>
            ))}
          </div>
        )}

        <Footer />
      </VStack>
    </VStack>
  );
}
