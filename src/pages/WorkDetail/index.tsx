import * as t from './info.css';
import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { CircleAlert, Loader2, SquareArrowOutUpRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { resolveAssetUrl } from '@/api/client';
import { useWork } from '@/api/works';
import type { Work } from '@/api/works/schema';
import { HStack, VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { PdfViewer } from '@/components/ui/PdfViewer';
import { Typography } from '@/components/ui/Typography';

function ArrowBack() {
  return (
    <svg
      fill='none'
      height='18'
      viewBox='0 0 18 18'
      width='18'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M8.30078 1.01172C8.57232 0.978349 8.84855 1.01592 9.10254 1.12109C9.35667 1.22637 9.57861 1.39555 9.74707 1.61133L9.81641 1.70605L9.87793 1.80664C10.0126 2.04465 10.0839 2.31409 10.084 2.58887V5.16699H14.917C15.3425 5.16699 15.7529 5.31469 16.0791 5.58203L16.2139 5.7041L16.335 5.83789C16.6024 6.16415 16.75 6.57444 16.75 7V10.333C16.75 10.8192 16.5576 11.2861 16.2139 11.6299C15.87 11.9737 15.4032 12.167 14.917 12.167H10.084V14.7441L10.0791 14.8613C10.059 15.1343 9.96912 15.3982 9.81641 15.627C9.64179 15.8884 9.39296 16.0926 9.10254 16.2129C8.81222 16.3331 8.49277 16.3641 8.18457 16.3027C7.87638 16.2414 7.5933 16.0903 7.37109 15.8682L1.58789 10.0859C1.40162 9.89968 1.25315 9.67794 1.15234 9.43457C1.05163 9.1913 1 8.93028 1 8.66699C1.00003 8.40365 1.05156 8.14271 1.15234 7.89941C1.25315 7.65606 1.40163 7.43528 1.58789 7.24902L7.37109 1.46582L7.45703 1.38574C7.66434 1.207 7.91481 1.08395 8.18457 1.03027L8.30078 1.01172Z'
        fill='white'
        stroke={colorVars.brand.cherishCherry}
        strokeWidth='2'
      />
    </svg>
  );
}

function WorkDetailHeader({ title }: {
  title: string;
}) {
  const navigate = useNavigate();

  return (
    <button
      type='button'
      className={s.header}
      onClick={() => navigate(-1)}
    >
      <HStack
        align='center'
        spacing={4}
      >
        <ArrowBack />

        <Typography
          variant='title.display'
          color={colorVars.static.white}
          className={s.titleStroke}
        >
          {title}
        </Typography>
      </HStack>
    </button>
  );
}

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
          <div className={t.gridCenter}>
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
                    <SquareArrowOutUpRight
                      aria-hidden
                      size={16}
                    />

                    <Typography
                      variant='body.default'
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
        <div className={t.gridCenter}>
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

  const sortedMedia = [...data.media].sort((a, b) => a.order - b.order);
  const hasMedia = sortedMedia.length > 0;
  const thumbnail = data.thumbnail;
  const thumbnailType = thumbnail?.type?.toUpperCase() ?? null;

  function resolveYouTubeEmbed(url: string) {
    try {
      const u = new URL(url);

      let videoId: string | null = null;

      if (u.hostname === 'youtu.be') {
        videoId = u.pathname.slice(1);
      } else if (u.hostname.includes('youtube.com')) {
        videoId = u.searchParams.get('v');

        if (!videoId && u.pathname.startsWith('/embed/')) {
          videoId = u.pathname.replace('/embed/', '');
        }
      }

      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    } catch {
      return url;
    }
  }

  function renderMediaItem(id: string, type: string, url: string, caption: string | null) {
    const t = type.toUpperCase();

    if (t === 'IMAGE') {
      return (
        <img
          key={id}
          alt={caption || data!.title}
          src={resolveAssetUrl(url)}
          style={{
            display: 'block', width: '100%', height: 'auto',
          }}
        />
      );
    }

    if (t === 'VIDEO') {
      return (
        <video
          key={id}
          controls
          playsInline
          src={resolveAssetUrl(url)}
          style={{
            display: 'block', width: '100%', height: 'auto', backgroundColor: '#000',
          }}
        >
          {caption && (
            <track
              kind='captions'
              label={caption}
            />
          )}
        </video>
      );
    }

    if (t === 'PDF') {
      return (
        <PdfViewer
          key={id}
          url={resolveAssetUrl(url)}
        />
      );
    }

    if (t === 'YOUTUBE') {
      return (
        <div
          key={id}
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '56.25%',
          }}
        >
          <iframe
            allowFullScreen
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            src={resolveYouTubeEmbed(url)}
            title={caption || data!.title}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        </div>
      );
    }

    if (t === 'EMBED') {
      return (
        <iframe
          key={id}
          allowFullScreen
          src={url}
          title={caption || data!.title}
          style={{
            display: 'block',
            width: '100%',
            height: '100vh',
            border: 'none',
          }}
        />
      );
    }

    return null;
  }

  return (
    <VStack fullWidth>
      <WorkDetailHeader title={data.title} />

      {hasMedia
        ? sortedMedia.map(media => renderMediaItem(media.id, media.type, media.url, media.caption))
        : thumbnail != null
          ? thumbnailType === 'IMAGE'
            ? (
              <img
                alt={data.title}
                src={resolveAssetUrl(thumbnail.url)}
                style={{
                  display: 'block', width: '100%', height: 'auto',
                }}
              />
            )
            : thumbnailType === 'VIDEO'
              ? (
                <video
                  controls
                  playsInline
                  src={resolveAssetUrl(thumbnail.url)}
                  style={{
                    display: 'block', width: '100%', height: 'auto', backgroundColor: '#000',
                  }}
                />
              )
              : thumbnailType === 'PDF' || thumbnail.mimeType === 'application/pdf'
                ? (
                  <PdfViewer
                    url={resolveAssetUrl(thumbnail.url)}
                  />
                )
                : thumbnailType === 'YOUTUBE'
                  ? (
                    <div
                      style={{
                        position: 'relative', width: '100%', paddingBottom: '56.25%',
                      }}
                    >
                      <iframe
                        allowFullScreen
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                        src={resolveYouTubeEmbed(thumbnail.url)}
                        title={data.title}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          border: 'none',
                        }}
                      />
                    </div>
                  )
                  : thumbnailType === 'EMBED'
                    ? (
                      <iframe
                        allowFullScreen
                        src={thumbnail.url}
                        title={data.title}
                        style={{
                          display: 'block',
                          width: '100%',
                          height: '100vh',
                          border: 'none',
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
                          표시할 미디어가 없습니다.
                        </Typography>
                      </VStack>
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
                표시할 미디어가 없습니다.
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
