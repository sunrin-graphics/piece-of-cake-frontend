import * as t from './info.css';
import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { CircleAlert, ExternalLink, Loader2 } from 'lucide-react';
import { useParams } from 'react-router';
import { resolveAssetUrl } from '@/api/client';
import { useWork } from '@/api/works';
import type { Work } from '@/api/works/schema';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { Typography } from '@/components/ui/Typography';

function WorkInfoTable({ data }: {
  data: Work;
}) {
  return (
    <div className={t.table}>
      <div className={t.tableHeader}>
        <div className={t.grid}>
          <Typography
            variant='body.default'
            color={colorVars.static.white}
          >
            종류
          </Typography>

          <Typography
            variant='body.default'
            color={colorVars.static.white}
          >
            설명
          </Typography>
        </div>
      </div>

      {data.graduates.length > 0 && (
        <div className={t.tableRow}>
          <div className={t.grid}>
            <Typography
              variant='body.default'
              color={colorVars.grayscale[6]}
            >
              참여 인원
            </Typography>

            <div
              style={{
                display: 'flex', flexWrap: 'wrap', gap: '4px 12px',
              }}
            >
              {data.graduates.map(({ graduate }) => graduate.instagram
                ? (
                  <a
                    key={graduate.id}
                    className={t.graduateLink}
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
                      {graduate.name}
                    </Typography>
                  </a>
                )
                : (
                  <Typography
                    key={graduate.id}
                    variant='body.default'
                    color={colorVars.grayscale[6]}
                  >
                    {graduate.name}
                  </Typography>
                ))}
            </div>
          </div>
        </div>
      )}

      <div className={t.tableRow}>
        <div className={t.grid}>
          <Typography
            variant='body.default'
            color={colorVars.grayscale[6]}
          >
            작품 설명
          </Typography>

          <Typography
            variant='body.default'
            color={colorVars.grayscale[6]}
            style={{ whiteSpace: 'pre-line' }}
          >
            {data.description}
          </Typography>
        </div>
      </div>

      <div className={t.tableRow}>
        <div className={t.grid}>
          <Typography
            variant='body.default'
            color={colorVars.grayscale[6]}
          >
            참가 성분
          </Typography>

          <Typography
            variant='body.default'
            color={colorVars.grayscale[6]}
          >
            {data.keywords}
          </Typography>
        </div>
      </div>
    </div>
  );
}

function WorkDetailContent({ id }: {
  id: string;
}) {
  const {
    data,
    isPending,
    isError,
  } = useWork(id);

  if (isPending) {
    return (
      <VStack
        fullWidth
        fullHeight
        align='center'
        justify='center'
        spacing={8}
        style={{ minHeight: '60vh' }}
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
        >
          불러오는 중...
        </Typography>
      </VStack>
    );
  }

  if (isError || data == null) {
    return (
      <VStack
        fullWidth
        fullHeight
        align='center'
        justify='center'
        spacing={8}
        style={{ minHeight: '60vh' }}
      >
        <CircleAlert
          aria-hidden
          color={colorVars.brand.cherishCherry}
          size={24}
        />

        <Typography
          variant='body.default'
          color={colorVars.brand.cherishCherry}
        >
          작품을 불러오지 못했습니다.
        </Typography>
      </VStack>
    );
  }

  const images = [...data.media]
    .sort((a, b) => a.order - b.order)
    .filter(m => m.type === 'IMAGE');

  const hasMedia = images.length > 0;
  const thumbnailIsImage = data.thumbnail.type === 'IMAGE';

  return (
    <VStack fullWidth>
      {hasMedia
        ? images.map(media => (
          <img
            key={media.id}
            alt={media.caption || data.title}
            src={resolveAssetUrl(media.url)}
            style={{
              display: 'block', width: '100%', height: 'auto',
            }}
          />
        ))
        : thumbnailIsImage
          ? (
            <img
              alt={data.title}
              src={resolveAssetUrl(data.thumbnail.url)}
              style={{
                display: 'block', width: '100%', height: 'auto',
              }}
            />
          )
          : (
            <VStack
              fullWidth
              align='center'
              justify='center'
              spacing={8}
              style={{ minHeight: '40vh' }}
            >
              <Typography
                variant='body.default'
                color={colorVars.grayscale[50]}
              >
                표시할 이미지가 없습니다.
              </Typography>
            </VStack>
          )}

      <VStack
        fullWidth
        spacing={8}
        padding={24}
      >
        <WorkInfoTable data={data} />
        <Footer />
      </VStack>
    </VStack>
  );
}

export function WorkDetailPage() {
  const { id } = useParams<{
    id: string;
  }>();

  if (id == null) {
    return null;
  }

  return <WorkDetailContent id={id} />;
}
